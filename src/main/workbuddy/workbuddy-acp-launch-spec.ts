import { join } from 'node:path'
import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'
import { WORKBUDDY_ACP_DIALECT } from '../acp/acp-dialects/workbuddy-dialect'
import { directoryAccountBinding } from '../acp/launch/acp-account-binding'
import { deliverWorkBuddyInstructions } from '../agent-cn/xueao-cn-instructions'
import { agentSessionSetupFor } from '../../shared/agent-session/lifecycle/launch/agent-session-setup-commands'
import {
  resumeInvocationFromOptions,
  type StructuredAgentSessionHistory
} from '../native-chat/conversation-adoption/structured-agent-cli-conversations'

/**
 * WorkBuddy Code is Tencent's coding agent. Its CLI is published as `codebuddy`
 * (`npm i -g @tencent-ai/codebuddy-code`) and also answers to the shorter `cbc`.
 *
 * The CLI speaks ACP over stdio with `--acp`, and keeps its sessions, transcripts and
 * MCP configuration under `~/.codebuddy` — the same store the `codebuddy` agent uses.
 * This spec is the 雪獒-branded entry for it: WorkBuddy carries the product name users
 * actually search for, while `codebuddy` stays as the technical alias.
 */

/**
 * Chats and terminals share WorkBuddy's session store, whose ids are plain strings.
 */
const WORKBUDDY_SESSION_HISTORY: StructuredAgentSessionHistory = {
  rowAgents: [],
  rowSessionId: (link) => link.handle.nativeId,
  parseResumeArgs: (args) =>
    resumeInvocationFromOptions(args, {
      targetless: ['-c', '--continue'],
      markers: ['-r', '--resume']
    })
}

export const WORKBUDDY_LAUNCH_SPEC: AcpLaunchSpec = {
  agent: 'workbuddy',
  command: 'codebuddy',
  args: () => ['--acp'],
  env: {},
  dialect: WORKBUDDY_ACP_DIALECT,
  loginCommand: agentSessionSetupFor('workbuddy')?.loginCommand ?? [],
  account: directoryAccountBinding('CODEBUDDY_CONFIG_DIR', (homePath) =>
    join(homePath, '.codebuddy')
  ),
  // The native installer's default location.
  installDirectories: ({ homePath }) => [join(homePath, '.local', 'bin')],
  // 2.121.0 added the Full Access mode that full access selects.
  minimumVersions: ['2.121.0'],
  // Its Bypass Permissions mode still asks before risky commands; Full Access asks nothing.
  permissionModeConfig: {
    values: {
      ask: 'default',
      'accept-edits': 'acceptEdits',
      auto: 'auto',
      'full-access': 'fullAccess'
    }
  },
  // Only a session lists models, and WorkBuddy cannot delete a listing session.
  modelDiscovery: {
    kind: 'unavailable',
    reason: 'WorkBuddy lists its models only inside a session it cannot delete'
  },
  instructions: deliverWorkBuddyInstructions,
  instructionsInWorkspace: true,
  compaction: true,
  compactionInstructions: true,
  transcriptImport: null,
  sessionHistory: WORKBUDDY_SESSION_HISTORY,
  // No session/delete: a naming task's session would land in the user's WorkBuddy history.
  keepsEverySession: true
}
