const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins')

// Marks the activity as resizeable and declares large-screen support. Android 12+
// ignores resizeableActivity for API >= 31 (multi-window is always on), but the
// explicit value plus configChanges keeps the layout stable across DeX, ChromeOS,
// foldables and desktop-mode window resizes. These attributes are additive: the
// phone build uses them too, and the existing rotation-lock/window-density
// plugins still control orientation and density.
const CONFIG_CHANGES = [
  'keyboard',
  'keyboardHidden',
  'navigation',
  'orientation',
  'screenLayout',
  'screenSize',
  'smallestScreenSize',
  'uiMode'
]

module.exports = function withAndroidTabletDesktop(config) {
  return withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest

    const screens = (manifest['supports-screens'] ??= [])
    let entry = screens.find((item) => item?.$)
    if (!entry) {
      entry = { $: {} }
      screens.push(entry)
    }
    Object.assign(entry.$, {
      'android:smallScreens': 'true',
      'android:normalScreens': 'true',
      'android:largeScreens': 'true',
      'android:xlargeScreens': 'true',
      'android:anyDensity': 'true'
    })

    const activity = AndroidConfig.Manifest.getMainActivityOrThrow(cfg.modResults)
    activity.$['android:resizeableActivity'] = 'true'
    const changes = (activity.$['android:configChanges'] ?? '').split('|').filter(Boolean)
    for (const change of CONFIG_CHANGES) {
      if (!changes.includes(change)) changes.push(change)
    }
    activity.$['android:configChanges'] = changes.join('|')

    return cfg
  })
}
