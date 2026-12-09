param(
  [Parameter(Mandatory)][string]$Apk,
  [switch]$WithoutRust
)
$ErrorActionPreference = 'Stop'
# Check the actual package after Gradle merges assets, including incremental builds.
$archive = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $Apk).Path)
try {
  $required = @(
    'assets/android-notices.txt',
    'assets/game/licenses/coding-dungeons.txt',
    'assets/game/licenses/emscripten.txt',
    'assets/game/licenses/quickjs-provenance.json',
    'assets/game/licenses/typescript-third-party.txt',
    'assets/game/runtime/go/manifest.json',
    'assets/game/runtime/go/compile.wasm',
    'assets/game/runtime/go/link.wasm',
    'assets/game/runtime/go/LICENSE',
    'assets/game/runtime/go/PATENTS'
  )
  if ($WithoutRust) {
    if ($archive.Entries.FullName -match '(^|/)runtime/rust/|(^|/)(rustc\.wasm|sysroot\.bundle)$') {
      throw 'The APK contains unexpected Rust runtime assets. Do not distribute it.'
    }
  } else {
    $required += @('assets/game/runtime/rust/manifest.json', 'assets/game/runtime/rust/rustc.wasm', 'assets/game/runtime/rust/sysroot.bundle')
  }
  foreach ($path in $required) {
    if ($archive.GetEntry($path).Length -le 0) { throw "The APK is missing required content at $path." }
  }
} finally {
  $archive.Dispose()
}
