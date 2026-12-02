import { AbilityConstant, UIAbility, Want } from '@kit.AbilityKit'
import { window } from '@kit.ArkUI'
import { hilog } from '@kit.PerformanceAnalysisKit'

export default class EntryAbility extends UIAbility {
  onCreate(want: Want, launchParam: AbilityConstant.LaunchParam): void {
    hilog.info(0x0000, 'XueaoAbility', 'onCreate')
  }

  onWindowStageCreate(windowStage: window.WindowStage): void {
    hilog.info(0x0000, 'XueaoAbility', 'onWindowStageCreate')
    windowStage.loadContent('pages/Index', (err) => {
      if (err.code) {
        hilog.error(0x0000, 'XueaoAbility', 'loadContent failed: %{public}s', JSON.stringify(err))
        return
      }
    })
  }

  onForeground(): void {
    hilog.info(0x0000, 'XueaoAbility', 'onForeground')
  }

  onBackground(): void {
    hilog.info(0x0000, 'XueaoAbility', 'onBackground')
  }

  onWindowStageDestroy(): void {
    hilog.info(0x0000, 'XueaoAbility', 'onWindowStageDestroy')
  }

  onDestroy(): void {
    hilog.info(0x0000, 'XueaoAbility', 'onDestroy')
  }
}
