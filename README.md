# 灵枢 Nexus

> 开源的 AI 编排器。让多个 AI 编程助手在隔离的工作区里并行干活，结果集中在一个界面里查看和对比。
>
> *An open-source AI orchestrator. Run multiple AI coding agents in parallel, each in its own isolated workspace, and review every result in one place.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Powered by Orca](https://img.shields.io/badge/powered%20by-Orca-111111.svg)](https://github.com/stablyai/orca)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com/new/clone?repository-url=https://github.com/justningjx/xueao)

---

## 下载安装 / Downloads

官网可直接下载：[**xueao-site.app.workbuddy.host**](https://xueao-site.app.workbuddy.host/?sharecode=WCIR325HER) · 源码构建见 [GitHub Releases](https://github.com/justningjx/xueao/releases/latest)。

| 平台 | 安装包 | 备注 |
|---|---|---|
| Windows | `.exe` | 未签名，SmartScreen 提示时选择「仍要运行」 |
| macOS | `.dmg` | Apple Silicon (arm64)，未公证，首次启动需在「隐私与安全性」中允许 |
| Android | `.apk` | 调试签名，允许安装未知来源后可直接安装 |
| 鸿蒙 HarmonyOS | PWA + ArkTS 壳工程 | 推荐浏览器「添加到桌面」；原生 HAP 需用你的华为账号签名构建，见 [`harmony/`](harmony/) |

> 鸿蒙说明：上游没有 ArkTS 工程，完整的编排能力需要桌面版或 Android 版。HarmonyOS 4 及以下可直接安装上面的 Android APK；HarmonyOS NEXT 可用浏览器打开 <https://xueao-site.app.workbuddy.host/?sharecode=WCIR325HER> 后选择「添加到桌面」，官网已支持 PWA。仓库内 [`harmony/`](harmony/) 提供了 ArkTS Web 壳工程，用 DevEco Studio 登录华为账号自动签名后即可构建可安装的 `.hap`。GitHub Actions 无法代为签名，因此不提供预签名 HAP。

---

## 这是什么 / What this is

**灵枢** 是一个开源的 AI 编排器。它的设计理念很简单：

> 每个 AI 都是一个独立的「工人」，灵枢给每个工人分配单独的工作区（git worktree），你坐在中央控制台统一调度。

有了它，你不用再在多个终端窗口之间手忙脚乱地切换，所有任务的进度都一目了然。

**Nexus** is an open-source AI orchestrator. Each agent is an independent worker; Nexus gives
every worker its own git worktree, and you steer them all from a single central console.

---

## 为什么是「灵枢」/ Why Nexus

灵枢（líng shū），"灵"指智能，"枢"指中枢、枢纽。在《黄帝内经》中，《灵枢》讲的是经络与穴位的连通——正是这套系统把全身各部分协调为一个整体。

我们把这个名字给了这个项目，因为它做的事很像：**多个各自独立的 AI，在各自的工作区里并行干活，最终所有结果汇聚到同一个中枢，由你统一调度。**

Orca 是很好的起点，但它诞生于英文世界。灵枢在此基础上做两件事：

1. **把国产 AI 变成一等公民** —— WorkBuddy Code、千问办公、通义千问、Kimi Code、ZCode、DeepSeek 等，与 Claude Code / Codex 平起平坐。
2. **把界面和官网做成中文优先** —— 桌面端、官网、文档全部双语。

Orca is an excellent foundation, but it was born in an English-first world. Nexus builds on it
by making Chinese-market agents first-class citizens and putting Chinese first in the interface.

---

## 核心特性 / Features

| | |
|---|---|
| 🧩 **并行工作区** | 每个 AI 一个独立 git worktree，改动互不干扰 |
| 🔍 **集中对比** | 所有输出、diff、终端记录汇总在一处，一眼比出最优解 |
| 💬 **聊天或终端** | 像 IDE 一样对话，或直接接管终端手动操作 |
| 🇨🇳 **国产 AI 优先** | WorkBuddy、千问办公、通义千问、Kimi、ZCode、DeepSeek 原生支持 |
| 🧩 **插件生态** | 主题、编辑器、面板、语言包均可扩展 |
| 🔓 **完全开源** | MIT 协议，无付费墙，用你自己的订阅额度 |

---

## 快速开始 / Quick start

### 1. 装上你要用的 AI CLI

```bash
# 国产 AI / China-made agents
npm install -g @tencent-ai/codebuddy-code   # WorkBuddy Code
npm install -g @qodercn-ai/qoderclicn         # 千问办公 QwenWork
npm install -g @qwen-code/qwen-code           # 通义千问 Qwen Code

# 国际主流 / Global agents
npm install -g @anthropic-ai/claude-code      # Claude Code
npm install -g @openai/codex                  # Codex
```

然后用**你自己的账号**登录：

```bash
codebuddy        # WorkBuddy Code：登录
qoderclicn login # 千问办公：登录（会打开浏览器）
qwen             # 通义千问：登录
claude           # Claude Code：登录
```

> 灵枢 不会替你登录，也不会碰你的账号。它只是启动你本地已登录的 CLI，消耗的仍是你自己的订阅额度。

### 2. 跑起来

```bash
# 从源码运行（开发）
pnpm install
pnpm dev

# 或者下载预编译版本
# https://github.com/justningjx/xueao/releases
```

---

## 支持的 AI / Supported agents

### 国产 AI

| Agent | CLI | 安装 |
|---|---|---|
| **WorkBuddy Code**（腾讯） | `codebuddy` | `npm i -g @tencent-ai/codebuddy-code` |
| **千问办公 QwenWork**（阿里） | `qoderclicn` | `npm i -g @qodercn-ai/qoderclicn` |
| **通义千问 Qwen Code**（阿里） | `qwen` | `npm i -g @qwen-code/qwen-code` |
| **Kimi Code**（月之暗面） | `kimi` | `curl -fsSL https://code.kimi.com/kimi-code/install.sh \| bash` |
| **ZCode**（智谱） | `zcode` | `npm i -g @z-ai/zcode` |
| **DeepSeek Harness** | `dsh` | 见官方文档 |

### 国际主流

Claude Code · Codex · Cursor · OpenCode · Grok · Gemini CLI · Copilot · Cline · Devin ·
Goose · Kiro · Amp · Kilocode · Mimo · OMP · Kimi 等。

> 只要 CLI 支持 **ACP（Agent Client Protocol）**，就能接进灵枢。

---

## 项目结构 / Repository layout

```
src/
  main/
    acp/acp-dialects/
      qwen-office-dialect.ts    # 千问办公的 ACP 方言
      workbuddy-dialect.ts      # WorkBuddy 的 ACP 方言
    qwen-office/                # 千问办公启动规格
    workbuddy/                  # WorkBuddy 启动规格
    agent-cn/                   # 灵枢的国产 AI 注册表
  shared/agent-launch/catalog/
    xueao-tui-agent-config.ts   # 新 agent 的发现与显示名
overlay/                        # 上游文件的改后版本（推送时覆盖上游路径）
website/                        # 中英文官网（源码）
scripts/                        # 构建、测试与推送脚本
docs/                           # 文档
```

### 为什么要分 overlay/ / Why an overlay

新增的 agent 光有自己的文件还不够——上游的 `acp-launch-registry.ts`、
`tui-agent.ts`、`tui-agent-config.ts` 等注册表必须认识它们，程序才真的接得上。

`overlay/` 存的就是这些上游文件的**改后完整版本**。推送时它们被放到上游路径上，
覆盖 fork 里的原版；主目录 `src/` 放的则是路径与上游不冲突的**新增文件**。

详见 [`docs/china-agents.md`](./docs/china-agents.md)。

---

## 开发 / Development

```bash
pnpm install
pnpm dev            # 桌面端
pnpm build          # 构建
pnpm test           # 测试
pnpm lint           # 检查

# 官网
cd website && node src/build.mjs   # 构建静态站到 website/public
```

---

## 官网 / Website

中英文双语，源码在 [`website/`](./website)：

- `website/src/lib/copy.ts` —— **所有文案的唯一来源**，中英结构完全对齐
- `website/src/lib/render.ts` —— 页面渲染
- `website/src/build.mjs` —— 构建脚本

```bash
cd website
node src/build.mjs
# 输出到 website/public/{zh,en}/index.html
```

---

## 官网部署 / Deploying the site

网站是纯静态的，根目录的 `vercel.json` 已经配好，**Deploy 按钮点一下就能上线**，无需在
控制台做任何设置：

> **[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com/new/clone?repository-url=https://github.com/justningjx/xueao)**

The site is static and `vercel.json` is already configured, so the button above deploys it
with no dashboard setup.

### 命令行 / From the command line

```bash
# 克隆后直接部署（vercel.json 会被自动读取）
git clone https://github.com/justningjx/xueao.git
cd xueao
npx vercel deploy --prod --yes
```

### 不想装依赖时的捷径 / Skipping the build

`website/public/` 里已经是构建好的产物，可以直接当成静态目录发布：

```bash
npx vercel deploy --prod --yes --cwd website/public
```

### 本地预览 / Previewing locally

```bash
cd website
npm run build      # 构建到 website/public
npx serve public   # 或任意静态服务器
```

### 配置说明 / How it is wired

| | |
|---|---|
| 构建命令 | `node --experimental-strip-types website/src/build.mjs` |
| 输出目录 | `website/public` |
| 依赖 | 无。构建脚本只用 Node 内置模块，`installCommand` 被显式跳过 |
| Node | 22.x（在 `vercel.json` 的 `engines` 里指定） |

---

## 致谢 / Acknowledgements

灵枢建立在 **[Orca](https://github.com/stablyai/orca)** 之上 —— 由 [Stably AI](https://github.com/stablyai)
开发的开源 Agent Development Environment。Orca 的架构（ACP 适配层、worktree 隔离、插件系统）
是灵枢得以存在的基础。本项目遵循其 MIT 协议。

Nexus is built on **[Orca](https://github.com/stablyai/orca)**, the open-source Agent Development
Environment by Stably AI. Orca's architecture — the ACP adapter layer, worktree isolation, the
plugin system — is what makes Nexus possible. This project follows its MIT licence.

---

## 协议 / License

[MIT](./LICENSE) © 灵枢 Nexus contributors
