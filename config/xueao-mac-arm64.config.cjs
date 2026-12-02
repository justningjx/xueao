// macOS arm64-only packaging config for the 雪獒 fork.
//
// The upstream config produces a universal (x64 + arm64) package and its
// afterPack hook hard-fails when a cross-compiled x64 terminal host cannot
// serve a PTY on an arm64 GitHub Runner. Building the native arm64 slice only
// keeps the packaged helper verifiable while still producing a real .dmg/.zip.
const base = require('./electron-builder.config.cjs')

base.mac = {
  ...base.mac,
  target: [
    { target: 'dmg', arch: ['arm64'] },
    { target: 'zip', arch: ['arm64'] }
  ]
}

module.exports = base
