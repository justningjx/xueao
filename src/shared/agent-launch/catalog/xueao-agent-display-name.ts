import {
  XUEAO_TUI_AGENT_DISPLAY_NAMES_EN,
  XUEAO_TUI_AGENT_DISPLAY_NAMES_ZH
} from './xueao-tui-agent-config'
import { tuiAgentDisplayName } from './tui-agent-display-names'

/**
 * The display name of an agent in the UI's language.
 *
 * The base catalog keeps English names for shared, non-localized surfaces (keybindings,
 * scripts). The UI itself shows a localized name, and for the agents 雪獒 adds the
 * Chinese name is the one users recognise: 千问办公, not "QwenWork".
 */
export function xueaoAgentDisplayName(agent: string, language: string): string | null {
  const isChinese = language === 'zh' || language === 'zh-Hant'
  const names = isChinese ? XUEAO_TUI_AGENT_DISPLAY_NAMES_ZH : XUEAO_TUI_AGENT_DISPLAY_NAMES_EN
  return names[agent] ?? tuiAgentDisplayName(agent)
}
