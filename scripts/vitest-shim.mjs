/**
 * A minimal stand-in for the parts of vitest the dialect tests use.
 *
 * The full toolchain is a heavy install; these tests only need describe, it and a few
 * matchers, so the shim keeps the suite runnable on a bare checkout.
 */

const suites = []
let current = null

export function describe(name, fn) {
  current = { name, tests: [] }
  suites.push(current)
  fn()
  current = null
}

export function it(name, fn) {
  current?.tests.push({ name, fn })
}

const show = (value) => {
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

export function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`expected ${show(expected)}, got ${show(actual)}`)
      }
    },
    toEqual(expected) {
      if (show(actual) !== show(expected)) {
        throw new Error(`expected ${show(expected)}, got ${show(actual)}`)
      }
    },
    toBeUndefined() {
      if (actual !== undefined) {
        throw new Error(`expected undefined, got ${show(actual)}`)
      }
    },
    toContain(expected) {
      if (!actual?.includes(expected)) {
        throw new Error(`expected to contain ${show(expected)}`)
      }
    }
  }
}

/** The suites collected so far, for the runner to report on. */
export const results = { suites }
