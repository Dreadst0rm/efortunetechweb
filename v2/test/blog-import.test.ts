import { describe, expect, it } from 'vitest'
import { listUpdateDates } from '../scripts/blog-updates-lib.mjs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const updatesDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'site',
  'content',
  'blog',
  'updates',
)

describe('blog update editions', () => {
  it('lists edition JSON files in the content folder', () => {
    const dates = listUpdateDates(updatesDir)
    expect(dates.length).toBeGreaterThanOrEqual(31)
    expect(dates).toContain('2026-11-27')
    expect(dates).toContain('2026-12-04')
    expect(dates).toContain('2026-12-11')
  })
})