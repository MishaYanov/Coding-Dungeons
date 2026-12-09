# Build & Test

The workflow remains at `.github/workflows/verify.yml` and is displayed as **Build & Test** in GitHub Actions. It runs for pushes to `main` and `release/**`, pull requests, and manual dispatch. Keeping the filename avoids changing references that select the workflow by its path.

| Job | Coverage |
| --- | --- |
| Application Tests | npm advisories; source app tests; browser reader/mobile journeys; lightweight Windows package smoke test; PDF, field-kit and text-edition checks; TypeScript and C# field-kit programs |
| Rust Book Compatibility (1.99.1) | Baseline book examples, complete labs, expected compiler rejections, and authored Rust challenge suites |
| Rust Book Compatibility (1.100.0) | The same checks on the newer supported host compiler |
| Coding Puzzle Validation | Checks both puzzle libraries, compiles solutions and alternatives, and reproduces the published counterexamples |
| verify | Requires the application job, the complete Rust matrix and the puzzle job to succeed |

The application job and Rust matrix run independently. `fail-fast: false` lets both compiler versions report results. The Rust job uses Python and Node standard libraries plus the selected Rust toolchain; it does not need npm or Python package installation.

The independent puzzle job runs the checked-in authoring fixtures with TypeScript and Rust. See [Coding Puzzles](CODING-PUZZLES.md) for how to add a question.

The final gate retains the `verify` check name. It runs with `always()` so a failed, canceled, or skipped dependency cannot silently skip the gate. Existing branch rules requiring `verify` cover all three groups.

Actions remain pinned to their reviewed commit hashes. Permissions remain `contents: read`, and checkout does not persist credentials. Multi-command PowerShell steps check native command exit codes before proceeding.

## Build dependency checks

The application job runs `npm audit --audit-level=high` against the entire lockfile, including build tools. Use `npm audit --omit=dev` to inspect the production dependency tree separately.

Electron Rebuild 4.2.1 requests node-gyp 12, which uses the old streaming API in tar 7. The scoped override selects node-gyp 13.2.0 so both header installation paths work with patched tar 8. Revisit the override when updating Electron Rebuild. The desktop header test exercises a local archive and a streamed download from a loopback fixture.

The current Windows installer toolchain still pulls in glob 7 through electron-winstaller. npm reports [one moderate advisory](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) against glob and its dependents. It concerns absolute ignore patterns in paths containing braces. The reviewed installer calls do not use that option. Keep installer builds on trusted inputs and revisit when the upstream tools migrate. A global glob override would break the callback API those tools expect.

## Local equivalents

```powershell
npm ci
npm test
npm run test:puzzles
npm run test:browser
rustup toolchain install 1.99.1 1.100.0 --profile minimal
python work/scripts/check_book_toolchains.py
python verify-worlds.py --check-typescript
python work/scripts/build-reader-text.py --check
```

See [book rebuilding](BOOK-BUILD.md) for Python/font dependencies and .NET field-kit checks. See [Rust book revisions](RUST-BOOK-REVISIONS.md) for saved-work compatibility and the revised labs.

The CI Windows package is a lightweight test package. Full native isolation, bundled model evaluation, installer payload/signing inspection, and installed Android tests require the staged local runtimes and the release validation workflow described in the project documentation. This CI workflow does not upload or publish those runtime packs or installers.
