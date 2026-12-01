import type { TuiAgent } from './tui-agent'
import type { TuiAgentConfigSource } from './tui-agent-config-types'

/**
 * 雪獒's additions to the TUI agent catalog.
 *
 * The base catalog lives in `tui-agent-config.ts` and is keyed by `TuiAgent`. These
 * entries are the ones 雪獒 adds for the Chinese market; they are merged into the
 * picker and the detection probe at startup.
 *
 * `workbuddy` and `qwen-office` are listed here even though a matching CLI already
 * exists under a Western name (`codebuddy`, `qoderclicn`): the product names Chinese
 * users search for are WorkBuddy and 千问办公, and a picker entry has to carry them.
 */
export const XUEAO_TUI_AGENT_CONFIG_SOURCE: Record<string, TuiAgentConfigSource> = {
  workbuddy: {
    // WorkBuddy Code ships as `codebuddy` and answers to the shorter `cbc` too.
    detectCmd: 'codebuddy',
    detectCmdAliases: ['cbc'],
    launchCmd: 'codebuddy',
    expectedProcess: 'codebuddy',
    promptInjectionMode: 'argv'
  },
  'qwen-office': {
    // The CN build is `qoderclicn`; the international build is `qodercli`.
    detectCmd: 'qoderclicn',
    detectCmdAliases: ['qodercli'],
    launchCmd: 'qoderclicn',
    expectedProcess: 'qoderclicn',
    promptInjectionMode: 'argv',
    // Qoder asks to trust the folder on first launch; pre-writing the answer keeps that
    // menu from swallowing the prompt the host pastes in.
    preflightTrust: 'qoder-cn'
  }
}

/** The agent ids 雪獒 adds on top of the base catalog. */
export const XUEAO_TUI_AGENT_IDS = Object.keys(XUEAO_TUI_AGENT_CONFIG_SOURCE) as TuiAgent[]

/** The Chinese display names, shown when the UI language is Chinese. */
export const XUEAO_TUI_AGENT_DISPLAY_NAMES_ZH: Record<string, string> = {
  workbuddy: 'WorkBuddy Code',
  'qwen-office': '千问办公',
  'qwen-code': '通义千问',
  codebuddy: 'CodeBuddy',
  kimi: 'Kimi Code',
  zcode: 'ZCode',
  dsh: 'DeepSeek',
  minimax: 'MiniMax',
  'mimo-code': 'MiMo Code',
  jcode: 'Jcode'
}

/** The English display names, matching the base catalog's wording. */
export const XUEAO_TUI_AGENT_DISPLAY_NAMES_EN: Record<string, string> = {
  workbuddy: 'WorkBuddy Code',
  'qwen-office': 'QwenWork',
  'qwen-code': 'Qwen Code',
  codebuddy: 'CodeBuddy',
  kimi: 'Kimi Code',
  zcode: 'ZCode',
  dsh: 'DeepSeek Harness',
  minimax: 'MiniMax',
  'mimo-code': 'MiMo Code',
  jcode: 'Jcode'
}
