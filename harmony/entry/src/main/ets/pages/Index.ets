import { webview } from '@kit.ArkWeb'

@Entry
@Component
struct Index {
  controller: webview.WebviewController = new webview.WebviewController()

  build() {
    Column() {
      Web({ src: 'https://xueao.dev/zh/', controller: this.controller })
        .width('100%')
        .height('100%')
        .domStorageAccess(true)
        .javaScriptAccess(true)
        .zoomAccess(false)
        .overviewModeAccess(true)
    }
    .width('100%')
    .height('100%')
  }
}
