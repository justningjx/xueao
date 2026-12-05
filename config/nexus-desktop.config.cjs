// 灵枢 Nexus desktop branding overlay.
//
// Requires the upstream electron-builder config verbatim and overrides only
// the user-visible brand fields: application name, appId, protocol, executable
// name, installer filename, icons and permission copy. All build/afterPack
// logic, resource packing and native-runtime verification stay untouched.
const path = require('node:path')
const base = require('./electron-builder.config.cjs')

const BRAND = '灵枢 Nexus'
const APP_ID = 'com.lingshu.nexus'
const RES = path.join(__dirname, '..', 'resources', 'nexus')
const ICO = path.join(RES, 'icon.ico')
const ICNS = path.join(RES, 'icon.icns')
const PNG = path.join(RES, 'icon.png')

// Upstream permission strings all start with "Orca allows ...". Replace the
// leading brand so macOS system dialogs name 灵枢, not Orca.
const mac = { ...base.mac, icon: ICNS }
if (mac.extendInfo) {
  const info = { ...mac.extendInfo }
  for (const key of Object.keys(info)) {
    if (typeof info[key] === 'string' && info[key].startsWith('Orca ')) {
      info[key] = BRAND + info[key].slice('Orca'.length)
    }
  }
  mac.extendInfo = info
}

const win = { ...base.win, executableName: 'Nexus', icon: ICO }
const linux = base.linux ? { ...base.linux, executableName: 'lingshu-nexus', icon: PNG } : undefined

module.exports = {
  ...base,
  appId: APP_ID,
  productName: BRAND,
  protocols: [{ name: BRAND, schemes: ['nexus'] }],
  mac,
  win,
  ...(linux ? { linux } : {}),
  dmg: { ...base.dmg, artifactName: 'lingshu-nexus-${arch}.${ext}' },
  nsis: { ...base.nsis, artifactName: 'lingshu-nexus-setup.${ext}' }
}
