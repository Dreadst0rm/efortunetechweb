import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const srcRoot = path.join(path.dirname(fileURLToPath(import.meta.url)))

function walk(dir: string): string[] {
  const out: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'content') continue
      out.push(...walk(full))
    } else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) {
      out.push(full)
    }
  }
  return out
}

describe('legal review banned marketing phrases in site source', () => {
  it('avoids valued at, old price, and guarantee-style wording', () => {
    const files = walk(srcRoot)
    const combined = files.map((f) => readFileSync(f, 'utf8')).join('\n')
    expect(combined).not.toMatch(/valued at/i)
    expect(combined).not.toMatch(/9,999/)
    expect(combined).not.toMatch(/\bmoney-back\b/i)
    expect(combined).not.toMatch(/satisfaction guaranteed/i)
    expect(combined).not.toMatch(/\bguarantee\b/i)
  })
})