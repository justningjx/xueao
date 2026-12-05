#!/usr/bin/env node
// Rewrites user-visible "Orca" strings in the desktop renderer's locale files
// to "灵枢 Nexus" at build time. Keys are never touched, so translation lookups
// keep working; only display values are rebranded. Runs once before the build.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const LOCALES = 'src/renderer/src/i18n/locales'
const BRAND = '灵枢 Nexus'

function rebrand(value) {
  if (typeof value === 'string') {
    return value
      .replace(/Orca/g, BRAND)
      .replace(/ORCA/g, 'NEXUS')
      .replace(/orca:\/\//g, 'nexus://')
  }
  if (Array.isArray(value)) return value.map(rebrand)
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) value[key] = rebrand(value[key])
  }
  return value
}

let files = 0
let changed = 0
for (const name of readdirSync(LOCALES)) {
  if (!name.endsWith('.json')) continue
  const path = join(LOCALES, name)
  const before = readFileSync(path, 'utf8')
  const data = JSON.parse(before)
  rebrand(data)
  const after = JSON.stringify(data)
  files += 1
  if (after !== before) {
    writeFileSync(path, after)
    changed += 1
  }
}
console.log(`[nexus-brand] locales processed: ${files}, rewritten: ${changed}`)
