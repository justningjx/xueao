import { describe, expect, it } from 'vitest'
import { QWEN_OFFICE_ACP_DIALECT } from './qwen-office-dialect'

describe('qwen-office dialect', () => {
  it('reads the tool name from the qoder metadata, not the title', () => {
    const update = {
      title: 'echo hello',
      kind: 'execute',
      _meta: { qoder: { toolName: 'Bash' } }
    } as never

    expect(QWEN_OFFICE_ACP_DIALECT.toolName!(update)).toBe('Bash')
  })

  it('drops the argument echo that arrives while a call is still streaming', () => {
    const update = {
      status: undefined,
      rawOutput: undefined,
      content: [{ type: 'content', content: { type: 'text', text: '{"comm' } }]
    } as never

    const normalized = QWEN_OFFICE_ACP_DIALECT.normalizeToolUpdate!(update)

    expect(normalized.content).toBeUndefined()
  })

  it('folds a streamed shell result into stdout', () => {
    const update = {
      status: 'pending',
      _meta: { qoder: { terminal_output: { data: 'building...\n' } } }
    } as never

    const normalized = QWEN_OFFICE_ACP_DIALECT.normalizeToolUpdate!(update)

    expect(normalized.rawOutput).toEqual({ stdout: 'building...\n' })
  })

  it('splits a finished shell result into stdout and exit code', () => {
    const update = {
      status: 'completed',
      rawOutput: 'all good',
      _meta: { qoder: { terminal_exit: { exitCode: 0 } } }
    } as never

    const normalized = QWEN_OFFICE_ACP_DIALECT.normalizeToolUpdate!(update)

    expect(normalized.rawOutput).toEqual({ stdout: 'all good', exitCode: 0 })
  })

  it('treats a completed call without an exit frame as a success of unknown code', () => {
    const update = { status: 'completed', rawOutput: 'done' } as never

    const normalized = QWEN_OFFICE_ACP_DIALECT.normalizeToolUpdate!(update)

    expect(normalized.status).toBe('completed')
    expect(normalized.rawOutput).toEqual({ stdout: 'done' })
  })

  it('withholds the commands that would empty the session', () => {
    expect(QWEN_OFFICE_ACP_DIALECT.withheldCommands!).toContain('clear')
    expect(QWEN_OFFICE_ACP_DIALECT.withheldCommands!).toContain('new')
  })
})
