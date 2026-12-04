/**
 * 灵枢's site copy, in Chinese and English.
 *
 * Every string the site renders lives here, so the two languages cannot drift apart
 * structurally: a missing translation is a missing key, not a blank line on the page.
 */

export type Locale = 'zh' | 'en'

export type SiteCopy = {
  nav: {
    product: string
    agents: string
    docs: string
    download: string
    github: string
    languageLabel: string
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    note: string
  }
  stats: { value: string; label: string }[]
  agents: {
    title: string
    subtitle: string
    groups: { title: string; agents: { name: string; note: string }[] }[]
    footnote: string
  }
  features: {
    title: string
    subtitle: string
    items: {
      icon: string
      title: string
      body: string
    }[]
  }
  howItWorks: {
    title: string
    subtitle: string
    steps: { step: string; title: string; body: string }[]
  }
  cta: {
    title: string
    body: string
    primary: string
    secondary: string
    platforms: string
  }
  downloads: {
    title: string
    subtitle: string
    version: string
    latest: string
    windows: { name: string; detail: string; button: string; note: string }
    macos: { name: string; detail: string; button: string; note: string }
    android: { name: string; detail: string; button: string; note: string }
    harmony: { name: string; detail: string; button: string; note: string }
    checksum: string
  }
  faq: {
    title: string
    items: { question: string; answer: string }[]
  }
  footer: {
    tagline: string
    product: string
    resources: string
    community: string
    license: string
    copyright: string
  }
}

export const siteCopy: Record<Locale, SiteCopy> = {
  zh: {
    nav: {
      product: '灵枢',
      agents: '支持的 AI',
      docs: '文档',
      download: '下载',
      github: 'GitHub',
      languageLabel: 'English'
    },
    hero: {
      eyebrow: '开源 AI 编排器',
      title: '让多个 AI 编程助手在隔离的工作区里并行干活',
      subtitle:
        '每个 AI 都是一个独立的「工人」，灵枢给它分配单独的 git worktree。你坐在中央控制台统一调度，所有任务的进度一目了然。',
      primaryCta: '立即开始',
      secondaryCta: '查看 GitHub',
      note: '免费开源 · 支持 WorkBuddy、千问办公等国产 AI · macOS / Windows / Linux'
    },
    stats: [
      { value: '20+', label: '支持 AI 助手' },
      { value: '100%', label: '开源（MIT）' },
      { value: '1', label: '中央控制台' },
      { value: '∞', label: '并行工作区' }
    ],
    agents: {
      title: '你的 AI 工具链，都可以在这里并行',
      subtitle:
        '灵枢不绑定任何一家厂商。装好哪个 CLI，就能在控制台里把它排进队列。',
      groups: [
        {
          title: '国产 AI',
          agents: [
            { name: 'WorkBuddy Code', note: '腾讯 · codebuddy CLI' },
            { name: '千问办公 QwenWork', note: '阿里 · qoderclicn CLI' },
            { name: '通义千问', note: '阿里 · qwen CLI' },
            { name: 'Kimi Code', note: '月之暗面 · kimi CLI' },
            { name: 'ZCode', note: '智谱 · zcode CLI' },
            { name: 'DeepSeek', note: '深度求索 · dsh CLI' }
          ]
        },
        {
          title: '国际主流',
          agents: [
            { name: 'Claude Code', note: 'Anthropic' },
            { name: 'Codex', note: 'OpenAI' },
            { name: 'Cursor', note: 'Cursor CLI' },
            { name: 'OpenCode', note: 'SST' },
            { name: 'Grok', note: 'xAI' },
            { name: 'Gemini CLI', note: 'Google' }
          ]
        }
      ],
      footnote: '只要求对应 CLI 已安装并登录。灵枢通过 ACP 协议与之通信，不修改你的任何配置。'
    },
    features: {
      title: '为并行而生的控制台',
      subtitle: '不是又一个终端标签页，是一个真正能同时盯住所有干活的调度台。',
      items: [
        {
          icon: 'worktree',
          title: '每人一个独立工作区',
          body: '每个 AI 拿到自己的 git worktree，改动互不干扰，谁也不会踩到谁的代码。'
        },
        {
          icon: 'compare',
          title: '结果集中对比',
          body: '所有任务的输出、diff、终端记录汇总在一个界面里，一眼比出哪个方案更好。'
        },
        {
          icon: 'terminal',
          title: '聊天或终端，随你',
          body: '既能像 IDE 一样和 AI 对话，也能直接接管它的终端手动敲命令。'
        },
        {
          icon: 'git',
          title: '原生 Git 集成',
          body: '分支、提交、diff 一应俱全，AI 的改动随时可以审阅再合入主线。'
        },
        {
          icon: 'plugins',
          title: '可扩展',
          body: '主题、编辑器、面板、语言包都可以用插件装进灵枢。'
        },
        {
          icon: 'anywhere',
          title: '随处可用',
          body: '桌面端之外还有手机伴侣，随时查看进度、派发新任务。'
        }
      ]
    },
    howItWorks: {
      title: '三步开始',
      subtitle: '装上 CLI，登录账号，剩下的交给灵枢。',
      steps: [
        {
          step: '01',
          title: '安装并登录你的 AI',
          body: '装好 codebuddy、qoderclicn、claude 或 codex，登录你自己的账号，用你自己的订阅额度。'
        },
        {
          step: '02',
          title: '把任务拆给工人',
          body: '在控制台里描述需求，灵枢自动为每个任务开一个隔离的 worktree，把任务派给对应 AI。'
        },
        {
          step: '03',
          title: '集中审阅结果',
          body: '所有 AI 干完活回到同一个界面，你在这里对比输出、挑出最佳方案并合入代码。'
        }
      ]
    },
    cta: {
      title: '别再在终端标签页之间手忙脚乱',
      body: '灵枢 免费、开源，今天就能装上用起来。',
      primary: '下载灵枢',
      secondary: '在 GitHub 上 Star',
      platforms: '官网直接下载 · 无需跳转 GitHub · 免费开源'
    },
    downloads: {
      title: '下载灵枢',
      subtitle: '选择你的平台，点击即下载最新版。所有安装包均由本仓库源码自动构建。',
      version: 'v1.4.214',
      latest: '最新版本',
      windows: {
        name: 'Windows',
        detail: 'Windows 10 / 11 · 64 位',
        button: '下载 .exe 安装包',
        note: '未签名：SmartScreen 提示时选择「仍要运行」'
      },
      macos: {
        name: 'macOS',
        detail: 'Apple Silicon (arm64) · macOS 12+',
        button: '下载 .dmg 安装包',
        note: '未公证：首次启动在「隐私与安全性」中允许'
      },
      android: {
        name: 'Android',
        detail: 'Android 8.0+ · 手机伴侣',
        button: '下载 .apk 安装包',
        note: '调试签名：允许安装未知来源后即可安装'
      },
      harmony: {
        name: '鸿蒙 HarmonyOS',
        detail: '添加到桌面即可使用',
        button: '添加到桌面',
        note: 'PWA 应用；NEXT 可自行签名构建 HAP'
      },
      checksum: '下载后可用 SHA-256 校验文件完整性'
    },
    faq: {
      title: '常见问题',
      items: [
        {
          question: '灵枢是什么？',
          answer:
            '灵枢是一个开源的 AI 编排器。它让多个 AI 编程助手在各自隔离的 git worktree 里并行工作，所有结果集中在一个中央控制台里查看和对比。'
        },
        {
          question: '它和 IDE 有什么区别？',
          answer:
            'IDE 是为「一个人打字」设计的。灵枢是为「多个人同时干活」设计的——每个 AI 是一个独立工人，各有工作区，你在中间调度。'
        },
        {
          question: '支持哪些 AI？',
          answer:
            '任何支持 ACP（Agent Client Protocol）的 CLI 都能接。目前包括 Claude Code、Codex、Cursor、OpenCode、Grok、WorkBuddy Code、千问办公、通义千问、Kimi Code、ZCode 等。'
        },
        {
          question: '需要哪个模型的订阅？',
          answer:
            '用你自己的。灵枢只是启动你本地已登录的 CLI，消耗的仍是你自己的账号额度，灵枢不额外收费。'
        },
        {
          question: 'git worktree 是怎么隔离的？',
          answer:
            '灵枢用 git worktree 为每个任务创建独立目录和分支。多个 AI 同时改代码也不会互相覆盖，任务结束后你再决定合哪个。'
        },
        {
          question: '免费吗？开源吗？',
          answer:
            '是的，采用 MIT 协议，完全免费开源。代码在 GitHub 上，欢迎提 issue 和 PR。'
        }
      ]
    },
    footer: {
      tagline: '开源的 AI 编排器。让多个 AI 助手并行干活，结果集中一处查看。',
      product: '产品',
      resources: '资源',
      community: '社区',
      license: 'MIT 协议 · 开源',
      copyright: '灵枢 Nexus · 基于 Orca 构建'
    }
  },
  en: {
    nav: {
      product: 'Nexus',
      agents: 'Agents',
      docs: 'Docs',
      download: 'Download',
      github: 'GitHub',
      languageLabel: '中文'
    },
    hero: {
      eyebrow: 'Open-source AI orchestrator',
      title: 'Let multiple AI coding agents work in parallel, each in its own isolated workspace',
      subtitle:
        'Every agent is an independent worker. Nexus gives each one its own git worktree, and you steer them all from a single central console where every task is visible at a glance.',
      primaryCta: 'Get started',
      secondaryCta: 'View on GitHub',
      note: 'Free and open source · Works with WorkBuddy, QwenWork and other CN agents · macOS / Windows / Linux'
    },
    stats: [
      { value: '20+', label: 'Supported agents' },
      { value: '100%', label: 'Open source (MIT)' },
      { value: '1', label: 'Central console' },
      { value: '∞', label: 'Parallel workspaces' }
    ],
    agents: {
      title: 'Your whole AI toolchain, running in parallel',
      subtitle:
        'Nexus is not tied to any vendor. Install a CLI, sign in, and it is ready to be queued in the console.',
      groups: [
        {
          title: 'China-made agents',
          agents: [
            { name: 'WorkBuddy Code', note: 'Tencent · codebuddy CLI' },
            { name: 'QwenWork', note: 'Alibaba · qoderclicn CLI' },
            { name: 'Qwen Code', note: 'Alibaba · qwen CLI' },
            { name: 'Kimi Code', note: 'Moonshot · kimi CLI' },
            { name: 'ZCode', note: 'Zhipu · zcode CLI' },
            { name: 'DeepSeek', note: 'DeepSeek · dsh CLI' }
          ]
        },
        {
          title: 'Global agents',
          agents: [
            { name: 'Claude Code', note: 'Anthropic' },
            { name: 'Codex', note: 'OpenAI' },
            { name: 'Cursor', note: 'Cursor CLI' },
            { name: 'OpenCode', note: 'SST' },
            { name: 'Grok', note: 'xAI' },
            { name: 'Gemini CLI', note: 'Google' }
          ]
        }
      ],
      footnote:
        'Only requires the matching CLI to be installed and signed in. Nexus talks to it over ACP and changes none of your configuration.'
    },
    features: {
      title: 'A console built for parallelism',
      subtitle: 'Not one more terminal tab — a dispatch desk that keeps every worker in sight.',
      items: [
        {
          icon: 'worktree',
          title: 'A workspace per worker',
          body: 'Each agent gets its own git worktree. Nobody trips over anybody else’s code while they work.'
        },
        {
          icon: 'compare',
          title: 'Compare results together',
          body: 'Every task’s output, diff and terminal log lands in one view, so the best approach is obvious at a glance.'
        },
        {
          icon: 'terminal',
          title: 'Chat or terminal',
          body: 'Talk to an agent like you would in an IDE, or take over its terminal and drive it by hand.'
        },
        {
          icon: 'git',
          title: 'Git done properly',
          body: 'Branches, commits and diffs are built in. Review what the agent changed, then merge what you want.'
        },
        {
          icon: 'plugins',
          title: 'Extensible',
          body: 'Themes, editors, panels and language packs can all be installed into Nexus as plugins.'
        },
        {
          icon: 'anywhere',
          title: 'Runs anywhere',
          body: 'A mobile companion keeps you in the loop, so you can check progress or hand out work on the go.'
        }
      ]
    },
    howItWorks: {
      title: 'Up in three steps',
      subtitle: 'Install the CLI, sign in, and let Nexus take it from there.',
      steps: [
        {
          step: '01',
          title: 'Install and sign in your agents',
          body: 'Set up codebuddy, qoderclicn, claude or codex and sign in with your own account — your own subscription covers the usage.'
        },
        {
          step: '02',
          title: 'Hand out the work',
          body: 'Describe the task in the console. Nexus spins up an isolated worktree per task and dispatches it to the right agent.'
        },
        {
          step: '03',
          title: 'Review everything together',
          body: 'Every agent reports back to the same place. Compare the outputs, pick the winner and merge it in.'
        }
      ]
    },
    cta: {
      title: 'Stop juggling terminal tabs',
      body: 'Nexus is free, open source, and ready to install today.',
      primary: 'Download Nexus',
      secondary: 'Star on GitHub',
      platforms: 'Download right here on the site — no GitHub redirect — free and open source'
    },
    downloads: {
      title: 'Download Nexus',
      subtitle: 'Pick your platform and download the latest build. Every installer is built automatically from this repository.',
      version: 'v1.4.214',
      latest: 'Latest version',
      windows: {
        name: 'Windows',
        detail: 'Windows 10 / 11 · 64-bit',
        button: 'Download .exe installer',
        note: 'Unsigned: choose "Run anyway" if SmartScreen warns'
      },
      macos: {
        name: 'macOS',
        detail: 'Apple Silicon (arm64) · macOS 12+',
        button: 'Download .dmg installer',
        note: 'Unnotarized: allow it in Privacy & Security on first launch'
      },
      android: {
        name: 'Android',
        detail: 'Android 8.0+ · mobile companion',
        button: 'Download .apk',
        note: 'Debug-signed: allow unknown sources to install'
      },
      harmony: {
        name: 'HarmonyOS',
        detail: 'Add to home screen to use',
        button: 'Add to home screen',
        note: 'PWA app; build a signed HAP yourself on NEXT'
      },
      checksum: 'Verify your download with SHA-256'
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          question: 'What is Nexus?',
          answer:
            'Nexus is an open-source AI orchestrator. It runs multiple AI coding agents in parallel, each in its own isolated git worktree, and brings every result to one central console to review and compare.'
        },
        {
          question: 'How is it different from an IDE?',
          answer:
            'IDEs are built for one person typing. Nexus is built for many people working at once — each agent is an independent worker with its own workspace, and you coordinate from the middle.'
        },
        {
          question: 'Which agents are supported?',
          answer:
            'Any CLI that speaks ACP (Agent Client Protocol). That currently includes Claude Code, Codex, Cursor, OpenCode, Grok, WorkBuddy Code, QwenWork, Qwen Code, Kimi Code, ZCode and more.'
        },
        {
          question: 'Do I need a subscription for a specific model?',
          answer:
            'Just your own. Nexus simply launches the CLI already signed in on your machine, so the usage is billed to your account. Nexus itself charges nothing.'
        },
        {
          question: 'How do the git worktrees isolate work?',
          answer:
            'Nexus creates a separate directory and branch per task with git worktree. Agents editing code at the same time never overwrite each other, and you decide what to merge afterwards.'
        },
        {
          question: 'Is it free and open source?',
          answer:
            'Yes — MIT licensed and completely free. The code is on GitHub; issues and pull requests are welcome.'
        }
      ]
    },
    footer: {
      tagline: 'An open-source AI orchestrator. Run many AI agents in parallel, review the results in one place.',
      product: 'Product',
      resources: 'Resources',
      community: 'Community',
      license: 'MIT licensed · Open source',
      copyright: 'Nexus 灵枢 · Built on Orca'
    }
  }
}

export const localeFromPath = (pathname: string): Locale =>
  pathname.startsWith('/zh') || pathname.startsWith('/en') ? pathname.slice(1, 3) as Locale : 'en'

export const copyFor = (locale: Locale): SiteCopy => siteCopy[locale]
