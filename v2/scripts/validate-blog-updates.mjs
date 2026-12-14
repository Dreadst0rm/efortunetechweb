/**
 * Ensure at least one Digest edition JSON exists before build.
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { listUpdateDates } from './blog-updates-lib.mjs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const updatesDir = path.join(root, 'site', 'content', 'blog', 'updates')

const dates = listUpdateDates(updatesDir)
if (dates.length === 0) {
  console.error(`no blog updates in ${updatesDir}`)
  process.exit(1)
}
console.log(`blog updates: ${dates.length} edition(s)`)