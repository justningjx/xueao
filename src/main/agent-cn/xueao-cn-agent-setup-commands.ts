/**
 * Install and sign-in commands for the agents 雪獒 adds for the Chinese market.
 *
 * These mirror the entries Orca keeps in
 * `src/shared/agent-session/lifecycle/launch/agent-session-setup-commands.ts`, which
 * stays the single source of truth for the agents it already ships. The CN agents are
 * listed here so a Chinese-language install can offer them without the host having to
 * know about two setup tables.
 */

export type XueaoAgentSetupCommand = {
  agent: string
  /** The command that signs the agent in; its first run opens a browser. */
  loginCommand: readonly string[]
  /** A POSIX shell line that installs the CLI. */
  installCommand?: string
  /** The official Windows PowerShell installer. */
  windowsInstallScript?: string
  /** A login that works from another device, where the browser cannot reach the host. */
  remoteLoginCommand?: readonly string[]
  /** The npm package the CLI ships in, when there is one. */
  npmPackage?: string
  /** The product's home page, shown when the CLI is missing. */
  homepage?: string
  /** The product's Chinese name, for the setup UI. */
  displayNameZh?: string
}

export const XUEAO_CN_AGENT_SETUP_COMMANDS: readonly XueaoAgentSetupCommand[] = [
  {
    agent: 'workbuddy',
    displayNameZh: 'WorkBuddy Code',
    loginCommand: ['codebuddy'],
    installCommand: 'npm install -g @tencent-ai/codebuddy-code',
    npmPackage: '@tencent-ai/codebuddy-code',
    homepage: 'https://www.workbuddy.cn'
  },
  {
    agent: 'qwen-office',
    displayNameZh: '千问办公',
    // The CLI opens the browser itself and prints the URL to follow.
    loginCommand: ['qoderclicn', 'login'],
    installCommand: 'npm install -g @qodercn-ai/qoderclicn',
    npmPackage: '@qodercn-ai/qoderclicn',
    homepage: 'https://qwenwork.cn'
  },
  {
    agent: 'qwen-code',
    displayNameZh: '通义千问',
    loginCommand: ['qwen'],
    installCommand: 'npm install -g @qwen-code/qwen-code',
    npmPackage: '@qwen-code/qwen-code',
    homepage: 'https://qwenlm.github.io/qwen-code-docs/'
  },
  {
    agent: 'kimi',
    displayNameZh: 'Kimi Code',
    loginCommand: ['kimi', 'login'],
    installCommand: 'curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash',
    homepage: 'https://code.kimi.com'
  },
  {
    agent: 'zcode',
    displayNameZh: 'ZCode',
    loginCommand: ['zcode', 'login'],
    installCommand: 'npm install -g @z-ai/zcode',
    npmPackage: '@z-ai/zcode',
    homepage: 'https://z.ai'
  }
]

/** The setup entry for `agent`, or null when it names no known CN agent. */
export function xueaoCnSetupCommandFor(
  agent: string
): XueaoAgentSetupCommand | null {
  return XUEAO_CN_AGENT_SETUP_COMMANDS.find((entry) => entry.agent === agent) ?? null
}
