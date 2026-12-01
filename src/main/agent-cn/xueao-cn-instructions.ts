/**
 * Standing-instruction delivery for the agents 雪獒 adds.
 *
 * ACP has no standard channel for standing instructions: each agent takes them its own
 * way. Orca keeps one delivery function per agent in `acp-instructions.ts`; the two
 * here follow the same pattern and are written as a separate module so 雪獒's additions
 * stay readable on their own.
 *
 * Both agents rebuild their system prompt from a file in the workspace at every start,
 * so each launch rewrites that file with the current text.
 */

import { join } from 'node:path'
import { writeFolderContextFile } from '../acp/launch/acp-folder-context-file'
import type { AcpInstructionsDelivery } from '../acp/launch/acp-instructions'

/**
 * Delivers the instructions on every launch.
 *
 * Orca keeps the same helper in `acp-instructions.ts`, but it is not exported from there;
 * the shape is small enough to restate without reaching into that module.
 */
const givenEachStart = (launch: (input: {
  text: string
  cwd: string
}) => Promise<Record<string, never>>): AcpInstructionsDelivery => ({
  eachStart: true,
  launch
})

/**
 * WorkBuddy Code rebuilds its system prompt from the folder's `WORKBUDDY.local.md` at every
 * start, reopens included. Its `--append-system-prompt` takes inline text only, which a grown
 * bot preamble would push past the Windows command-line limit — so the text goes in a file.
 */
export const deliverWorkBuddyInstructions: AcpInstructionsDelivery = givenEachStart(
  async ({ text, cwd }) => {
    await writeFolderContextFile(cwd, 'WORKBUDDY.local.md', 'WorkBuddy Code', text)
    return {}
  }
)

/**
 * 千问办公 (QwenWork) rebuilds its system prompt from the folder's `QWENWORK.local.md` at
 * every start. The name is deliberately not `QWEN.md`: that file belongs to 通义千问
 * (Qwen Code), and the two agents share a workspace often enough that one must not
 * overwrite the other's instructions.
 */
export const deliverQwenOfficeInstructions: AcpInstructionsDelivery = givenEachStart(
  async ({ text, cwd }) => {
    await writeFolderContextFile(cwd, 'QWENWORK.local.md', 'QwenWork', text)
    return {}
  }
)

/**
 * The workspace files 雪獒's agents read, kept in one place so the docs and the code
 * cannot drift apart.
 */
export const XUEAO_INSTRUCTION_FILES: Readonly<Record<string, string>> = {
  workbuddy: 'WORKBUDDY.local.md',
  'qwen-office': 'QWENWORK.local.md'
}

/** The instruction file `agent` reads, or null when it reads none. */
export function xueaoInstructionFileFor(agent: string): string | null {
  return XUEAO_INSTRUCTION_FILES[agent] ?? null
}
