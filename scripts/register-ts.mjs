/**
 * A module-resolution hook that lets Node run the TypeScript sources directly.
 *
 * The app itself is built with Vite, which resolves the extensionless relative imports
 * the sources use. This hook does the same for plain `node`, so the dialect tests can
 * run without the full toolchain.
 *
 *   node --import=./scripts/register-ts.mjs scripts/run-dialect-tests.mjs
 */

import { register } from 'node:module'
import { pathToFileURL } from 'node:url'

register('./ts-resolver.mjs', pathToFileURL(import.meta.dirname + '/'))
