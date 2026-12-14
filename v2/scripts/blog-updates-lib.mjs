import { existsSync, readdirSync } from 'node:fs'

/** @param {string} updatesDir */
export function listUpdateDates(updatesDir) {
  if (!existsSync(updatesDir)) return []
  return readdirSync(updatesDir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
    .sort()
}