# 雪獒 · HarmonyOS 入口

这是一个 ArkTS Web 壳工程，用 `Web` 组件加载雪獒官网（已支持 PWA，可添加到桌面）。

## 为什么不是完整的原生 HAP？

雪獒本体是 Electron 桌面应用 + Expo 移动应用，上游没有 ArkTS/鸿蒙工程。把整个编排器移植成原生 HAP 需要重写原生能力（git worktree、终端、ACP 通信、文件系统等），不是打包配置能解决的。这个壳工程提供的是**官方鸿蒙入口**：安装后是一个独立桌面图标，打开即进入雪獒站点，可查看文档、下载各平台安装包，并可通过浏览器的「添加到桌面」获得 PWA 体验。

如果你需要雪獒的完整编排能力，请使用 Windows / macOS 桌面版或 Android 版（HarmonyOS 4 及以下可直接安装 APK）。

## 构建安装包（需要华为开发者账号）

原生 HAP **必须由华为签名证书签名**才能安装，GitHub Actions 无法代签。请在本机用 DevEco Studio 构建：

1. 安装 DevEco Studio 5.x，并在 `File > Settings > SDK` 中安装 HarmonyOS SDK（API 12 或以上）。
2. 用 DevEco Studio 打开本目录（`harmony/`）。
3. 登录华为开发者账号，在 `File > Project Structure > Signing Configs` 中自动生成调试证书与 Profile（自动签名）。
4. 连接鸿蒙真机或启动模拟器，点击 Run；或执行 `Build > Build Hap(s)/APP(s) > Build Hap(s)`。
5. 产物位于 `entry/build/default/outputs/default/entry-default-signed.hap`，可直接安装到同账号设备。

命令行方式（已配置签名后）：

```bash
hvigorw assembleHap --mode module -p product=default -p buildMode=release
```

## 零签名方案（推荐）

用鸿蒙浏览器打开 <https://xueao.dev/zh/>，从菜单选择「添加到桌面」。官网已包含 PWA manifest 与 Service Worker，添加后会以独立窗口启动，并支持离线打开已缓存页面。

## 说明

- `AppScope/app.json5` 中的 `bundleName` 为 `dev.xueao.harmony`，自行分发前请改成你自己的域名反写标识，避免冲突。
- 图标资源由 `scripts/generate-harmony-icons.py` 生成，MIT 许可。
- 若要接入真正的原生编排能力，需要单独开发 ArkTS 模块；欢迎在 GitHub Issues 中讨论。
