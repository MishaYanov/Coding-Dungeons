import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';

const run = promisify(execFile);
const check = fileURLToPath(new URL('../work/scripts/check-android-assets.ps1', import.meta.url));

test('Android packaging rejects stale Rust files, missing private runtimes and absent notices', {
  skip:process.platform !== 'win32' && 'The Android packaging script runs on Windows.',
}, async t => {
  const dir = await mkdtemp(join(tmpdir(), 'android-pack-'));
  t.after(() => rm(dir, {recursive:true, force:true}));
  const base = ['android-notices.txt',
    ...['coding-dungeons.txt', 'emscripten.txt', 'quickjs-provenance.json', 'typescript-third-party.txt']
      .map(file => 'game/licenses/' + file),
    ...['manifest.json', 'compile.wasm', 'link.wasm', 'LICENSE', 'PATENTS'].map(file => 'game/runtime/go/' + file)];
  const rust = ['manifest.json', 'rustc.wasm', 'sysroot.bundle'].map(file => 'game/runtime/rust/' + file);
  const fixtures = {public:base, private:[...base, ...rust], stale:[...base, rust[1]], missing:base.slice(1)};
  await run('pwsh', ['-NoProfile', '-Command', `
    $ErrorActionPreference = 'Stop'
    foreach ($pair in ($env:FIXTURES | ConvertFrom-Json -AsHashtable).GetEnumerator()) {
      $zip = [IO.Compression.ZipFile]::Open((Join-Path $env:FIXTURE_DIR ($pair.Key + '.apk')), 'Create')
      try {
        foreach ($file in $pair.Value) {
          $stream = $zip.CreateEntry('assets/' + $file).Open()
          $stream.WriteByte(1)
          $stream.Dispose()
        }
      } finally { $zip.Dispose() }
    }
  `], {env:{...process.env, FIXTURE_DIR:dir, FIXTURES:JSON.stringify(fixtures)}});
  const verify = (name, ...args) => run('pwsh', ['-NoProfile', '-File', check, '-Apk', join(dir, name + '.apk'), ...args]);
  await verify('public', '-WithoutRust');
  await verify('private');
  await assert.rejects(verify('public'), /missing required content/);
  await assert.rejects(verify('stale', '-WithoutRust'), /unexpected Rust runtime/);
  await assert.rejects(verify('missing', '-WithoutRust'), /missing required content/);
});
