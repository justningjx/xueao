import { describe, expect, it } from 'vitest'
import { WORKBUDDY_ACP_DIALECT } from './workbuddy-dialect'

describe('workbuddy dialect', () => {
  it('reads the tool name from the codebuddy metadata, not the title', () => {
    const update = {
      title: 'ls -la',
      _meta: { 'codebuddy.ai/toolName': 'Bash' }
    } as never

    expect(WORKBUDDY_ACP_DIALECT.toolName!(update)).toBe('Bash')
  })

  it('drops the argument echo that arrives while a call is still streaming', () => {
    const update = {
      status: undefined,
      rawOutput: undefined,
      content: [{ type: 'content', content: { type: 'text', text: '{"path' } }]
    } as never

    const normalized = WORKBUDDY_ACP_DIALECT.normalizeToolUpdate!(update)

    expect(normalized.content).toBeUndefined()
  })

  it('splits a shell record into stdout, stderr and exit code', () => {
    const update = {
      status: 'completed',
      rawOutput: {
        type: 'text',
        text: 'Stdout: hello\nStderr: warn\nExit Code: 0\nSignal: '
      },
      _meta: {
        'codebuddy.ai/toolName': 'Bash',
        'codebuddy.ai/rawResponse': { exitCode: 0 }
      }
    } as never

    const normalized = WORKBUDDY_ACP_DIALECT.normalizeToolUpdate!(update)

    expect(normalized.rawOutput).toEqual({ stdout: 'hello', stderr: 'warn', exitCode: 0 })
  })

  it('marks a shell call that failed as failed', () => {
    const update = {
      status: 'completed',
      rawOutput: {
        type: 'text',
        text: 'Stdout: \nStderr: boom\nExit Code: 1\nSignal: '
      },
      _meta: {
        'codebuddy.ai/toolName': 'Bash',
        'codebuddy.ai/rawResponse': { exitCode: 1 }
      }
    } as never

    const normalized = WORKBUDDY_ACP_DIALECT.normalizeToolUpdate!(update)

    expect(normalized.status).toBe('failed')
    expect(normalized.rawOutput).toEqual({ stdout: '', stderr: 'boom', exitCode: 1 })
  })

  it('reads an empty stream as an empty string rather than the placeholder', () => {
    const update = {
      status: 'completed',
      rawOutput: {
        type: 'text',
        text: 'Stdout: (empty)\nStderr: (empty)\nExit Code: 0\nSignal: '
      },
      _meta: {
        'codebuddy.ai/toolName': 'Bash',
        'codebuddy.ai/rawResponse': { exitCode: 0 }
      }
    } as never

    const normalized = WORKBUDDY_ACP_DIALECT.normalizeToolUpdate!(update)

    // The placeholder is not a stream; an empty stderr is left out entirely.
    expect(normalized.rawOutput).toEqual({ stdout: '', exitCode: 0 })
  })
})
