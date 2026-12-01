/**
 * Runs the dialect test suites and reports the result.
 *
 *   node --import=./scripts/register-ts.mjs scripts/run-dialect-tests.mjs
 */

import { results } from './vitest-shim.mjs'

const SUITES = [
  '../src/main/acp/acp-dialects/qwen-office-dialect.test.ts',
  '../src/main/acp/acp-dialects/workbuddy-dialect.test.ts'
]

for (const suite of SUITES) {
  await import(new URL(suite, import.meta.url).href)
}

let passed = 0
let failed = 0

for (const suite of results.suites) {
  console.log(`\n${suite.name}`)
  for (const test of suite.tests) {
    try {
      await test.fn()
      console.log(`  PASS  ${test.name}`)
      passed++
    } catch (error) {
      console.log(`  FAIL  ${test.name}`)
      console.log(`        ${error.message}`)
      failed++
    }
  }
}

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
