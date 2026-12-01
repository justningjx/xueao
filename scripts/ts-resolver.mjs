/**
 * Resolves the extensionless relative imports the sources use, and maps `vitest` onto
 * the local shim, so the dialect tests run without installing the whole toolchain.
 *
 * Paired with `register-ts.mjs`.
 */

import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve as resolvePath } from 'node:path'

const SHIM = pathToFileURL(new URL('./vitest-shim.mjs', import.meta.url).pathname).href

export async function resolve(specifier, context, nextResolve) {
  if (specifier === 'vitest') {
    return { url: SHIM, shortCircuit: true, format: 'module' }
  }

  if (specifier.startsWith('.') && !/\.[cm]?[jt]sx?$/.test(specifier)) {
    const parent = context.parentURL ? fileURLToPath(context.parentURL) : process.cwd()
    const base = resolvePath(dirname(parent), specifier)
    for (const candidate of [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`]) {
      if (existsSync(candidate)) {
        return {
          url: pathToFileURL(candidate).href,
          shortCircuit: true,
          format: 'module-typescript'
        }
      }
    }
  }

  return nextResolve(specifier, context)
}
