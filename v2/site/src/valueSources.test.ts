import { describe, expect, it } from 'vitest'
import { valueSources } from './valueSources'

describe('valueSources', () => {
  it('lists fourteen 2026 published sources with URLs', () => {
    expect(valueSources).toHaveLength(14)
    for (const source of valueSources) {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.range.length).toBeGreaterThan(5)
    }
  })
})