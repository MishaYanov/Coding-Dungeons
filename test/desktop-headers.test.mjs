import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {createHash} from 'node:crypto';
import {once} from 'node:events';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {promisify} from 'node:util';

test('Electron rebuild can install headers from both streamed and local archives', async t => {
  // Resolve the pair used by Electron. A tar-only override can pass npm audit
  // and still break the streaming API used by earlier versions of node-gyp.
  const require = createRequire(import.meta.url);
  const rebuild = createRequire(require.resolve('@electron/rebuild'));
  const gyp = rebuild.resolve('node-gyp/bin/node-gyp.js');
  const tar = createRequire(gyp)('tar');
  const root = await mkdtemp(join(tmpdir(), 'dungeons-headers-'));
  t.after(() => rm(root, {recursive:true, force:true}));

  const version = process.versions.node;
  const prefix = 'node-v' + version;
  const name = prefix + '-headers.tar.gz';
  const archive = join(root, name);
  const headers = join(root, prefix, 'include', 'node');
  await mkdir(headers, {recursive:true});
  await writeFile(join(headers, 'node.h'), '// fixture');
  await writeFile(join(headers, 'config.gypi'), '{}');
  await writeFile(join(headers, 'skip.txt'), 'unrelated');
  await tar.create({cwd:root, file:archive, gzip:true}, [prefix]);

  // Windows also fetches an import library. Serve the complete distribution
  // fixture on loopback so the test never needs a public header download.
  const files = new Map([
    [name, await readFile(archive)],
    ['win-x64/node.lib', Buffer.from('fixture library')],
  ]);
  const sums = Array.from(files, ([key, bytes]) =>
    createHash('sha256').update(bytes).digest('hex') + '  ' + key);
  files.set('SHASUMS256.txt', Buffer.from(sums.join('\n') + '\n'));
  const server = createServer((req, res) => {
    const data = files.get(req.url.replace('/v' + version + '/', ''));
    res.writeHead(data ? 200 : 404);
    res.end(data);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const origin = 'http://127.0.0.1:' + server.address().port;

  for (const mode of ['stream', 'local']) {
    const dest = join(root, mode);
    const args = [gyp, 'install', '--target=' + version, '--arch=x64', '--devdir=' + dest, '--dist-url=' + origin];
    if (mode === 'local') args.push('--tarball=' + archive);
    await promisify(execFile)(process.execPath, args, {
      windowsHide:true, timeout:30_000, env:{...process.env, NO_PROXY:'127.0.0.1'},
    });
    const installed = join(dest, version, 'include', 'node');
    assert.equal(await readFile(join(installed, 'node.h'), 'utf8'), '// fixture');
    assert.equal(await readFile(join(installed, 'config.gypi'), 'utf8'), '{}');
    await assert.rejects(readFile(join(installed, 'skip.txt')), {code:'ENOENT'});
  }
});
