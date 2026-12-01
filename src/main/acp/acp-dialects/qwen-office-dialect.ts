import { z } from 'zod'
import { lazyZodSchema } from '../../../shared/schema/lazy-zod-schema'
import type { ToolCallUpdate } from '../generated/acp-protocol.generated'
import type { AcpDialect } from './acp-dialect'

/**
 * 千问办公 (QwenWork) runs on Qoder CLI CN, which speaks ACP over stdio.
 *
 * The wire shape differs from the standard dialect in three ways, all observed against
 * qoderclicn 1.1.6:
 *
 *  - the tool's identity lives only in `_meta.qoder.toolName`; `title` carries the call's
 *    human-readable input and `kind` only a coarse category (execute/search/edit), so
 *    reading either would collapse every shell tool into one row.
 *  - a completed shell call reports a plain string in `rawOutput`, while the streamed
 *    bytes of a long command arrive in `_meta.terminal_output.data`.
 *  - `session/new` already answers with the model list under `models.availableModels`
 *    and repeats it under the standard `configOptions` channel, so the model can be
 *    chosen without a separate listing session.
 */

const qoderToolMetaSchema = lazyZodSchema(() =>
  z.looseObject({ _meta: z.looseObject({ qoder: z.looseObject({ toolName: z.string().min(1) }) }) })
)

const terminalOutputSchema = lazyZodSchema(() =>
  z.looseObject({
    _meta: z.looseObject({
      qoder: z.looseObject({ terminal_output: z.looseObject({ data: z.string() }) })
    })
  })
)

const qoderShellResultSchema = lazyZodSchema(() =>
  z.looseObject({ _meta: z.looseObject({ qoder: z.looseObject({ terminal_exit: z.unknown() }) }) })
)

/**
 * The exit status arrives as its own frame rather than inside the result, so a finished
 * call that never reported one is a success with an unknown code — not a failure.
 */
function exitCodeFrom(update: ToolCallUpdate): number | undefined {
  const meta = qoderShellResultSchema.safeParse(update).data?._meta?.qoder
  const exit = meta?.terminal_exit
  if (typeof exit === 'number') {
    return exit
  }
  if (exit && typeof exit === 'object' && 'exitCode' in exit) {
    const code = (exit as { exitCode: unknown }).exitCode
    return typeof code === 'number' ? code : undefined
  }
  return undefined
}

/**
 * While a call's arguments stream, each update carries the newest JSON fragment as a
 * text block with no status and no output yet. The fragment is an input echo, never a
 * result, so it must not be rendered as one.
 */
function normalizeToolUpdate(update: ToolCallUpdate): ToolCallUpdate {
  if (update.status === undefined && update.rawOutput === undefined && update.content) {
    const { content: _arguments, ...rest } = update
    return rest
  }

  const streamed = terminalOutputSchema.safeParse(update).data?._meta?.qoder?.terminal_output?.data
  const exitCode = exitCodeFrom(update)

  // A long-running command streams its bytes first and reports the result last; the two
  // frames must not be folded into one another.
  if (typeof streamed === 'string' && typeof update.rawOutput !== 'string') {
    return {
      ...update,
      rawOutput: { stdout: streamed }
    }
  }

  if (typeof update.rawOutput === 'string') {
    return {
      ...update,
      rawOutput: {
        stdout: update.rawOutput,
        ...(exitCode === undefined ? {} : { exitCode })
      },
      // The result already says everything the echoed text says.
      content: update.content?.filter(
        (block) => !(block.type === 'content' && block.content.type === 'text')
      )
    }
  }

  return update
}

export const QWEN_OFFICE_ACP_DIALECT: AcpDialect = {
  normalizeToolUpdate,
  // Only `_meta.qoder.toolName` names the tool; the title is the call's input.
  toolName: (update) => qoderToolMetaSchema.safeParse(update).data?._meta?.qoder?.toolName,
  // QwenWork queues a prompt typed mid-turn and starts a turn of its own for a finished
  // background command, so the host must wait for the turn to end.
  reactiveWakeups: true,
  // /init writes the workspace memory file; /memory refreshes it.
  compactCommand: '/compact',
  // Each of these would empty the session under the chat's own transcript.
  withheldCommands: ['clear', 'reset', 'new']
}
