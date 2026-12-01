import { join } from 'node:path'
import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'
import { QWEN_OFFICE_ACP_DIALECT } from '../acp/acp-dialects/qwen-office-dialect'
import { directoryAccountBinding } from '../acp/launch/acp-account-binding'
import { windowsLocalAppDataBinDirectories } from '../acp/launch/acp-windows-install-directories'
import { deliverQwenOfficeInstructions } from '../agent-cn/xueao-cn-instructions'
import { agentSessionSetupFor } from '../../shared/agent-session/lifecycle/launch/agent-session-setup-commands'
import {
  resumeInvocationFromOptions,
  type StructuredAgentSessionHistory
} from '../native-chat/conversation-adoption/structured-agent-cli-conversations'

/**
 * 千问办公 (QwenWork) is Alibaba's office agent. Its CLI is Qoder CLI CN, published as
 * `qoderclicn`; the international build is the same program under the name `qodercli`.
 * The two share one dialect, so the spec points at whichever binary is installed.
 *
 * This is deliberately a separate agent from `qwen-code` (通义千问): they are different
 * products with different accounts, different login state and different model catalogs,
 * and a saved session of one is not resumable by the other.
 */

/**
 * Chats and terminals share Qoder's session store under `~/.qoder-cn`, whose ids are
 * plain strings. Session History does not list QwenWork rows yet.
 */
const QWEN_OFFICE_SESSION_HISTORY: StructuredAgentSessionHistory = {
  rowAgents: [],
  rowSessionId: (link) => link.handle.nativeId,
  parseResumeArgs: (args) =>
    resumeInvocationFromOptions(args, {
      targetless: ['-c', '--continue'],
      markers: ['-r', '--resume']
    })
}

export const QWEN_OFFICE_LAUNCH_SPEC: AcpLaunchSpec = {
  agent: 'qwen-office',
  command: 'qoderclicn',
  args: () => ['--acp'],
  env: {},
  dialect: QWEN_OFFICE_ACP_DIALECT,
  loginCommand: agentSessionSetupFor('qwen-office')?.loginCommand ?? [],
  // The CLI's own configuration directory; its sessions and credentials live there.
  account: directoryAccountBinding('QODERCN_CONFIG_DIR', (homePath) =>
    join(homePath, '.qoder-cn')
  ),
  // The npm installer drops both binaries into the global prefix; the CLI's own
  // installer uses `~/.local/bin` on Unix and `%LOCALAPPDATA%` on Windows.
  installDirectories: ({ env, homePath }) =>
    process.platform === 'win32'
      ? windowsLocalAppDataBinDirectories(env, homePath, 'qoder-cn')
      : [join(homePath, '.local', 'bin')],
  // 1.1.0 is the first release that answered ACP with the tool names this dialect reads.
  minimumVersions: ['1.1.0'],
  // QwenWork enforces its own modes; a session may start in the default one, so each
  // start sets one explicitly. `bypassPermissions` is the ACP name for the CLI's --yolo.
  permissionModeConfig: {
    values: {
      ask: 'default',
      'accept-edits': 'acceptEdits',
      'full-access': 'bypassPermissions',
      plan: 'plan'
    }
  },
  // The model list arrives with the session, so no listing session is needed.
  modelDiscovery: {
    kind: 'session',
    listingNamesConfiguredModel: false
  },
  instructions: deliverQwenOfficeInstructions,
  instructionsInWorkspace: true,
  compaction: true,
  compactionInstructions: true,
  transcriptImport: null,
  sessionHistory: QWEN_OFFICE_SESSION_HISTORY,
  // No session/delete: a naming task's session would land in the user's QwenWork history.
  keepsEverySession: true
}
