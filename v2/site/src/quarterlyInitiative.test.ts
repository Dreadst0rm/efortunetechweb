import { describe, expect, it } from 'vitest'
import {
  QUARTERLY_INITIATIVE_PRICE,
  quarterlyLargerProjectsNote,
  quarterlyProjectIncludes,
  quarterlyProjectScope,
  quarterlyScopingCtaLabel,
  quarterlyValueLine,
  startWithQuarterlyLine,
} from './quarterlyInitiative'

describe('quarterlyInitiative copy', () => {
  it('lists seven included project deliverables', () => {
    const titles = quarterlyProjectIncludes.map((i) => i.title)
    expect(titles).toEqual([
      'Current-state assessment',
      'Roadmap',
      'Defined-outcome delivery',
      'Executive readout',
      'Runbooks and knowledge transfer',
      '30 days of post-delivery support',
      'Industry peer evaluation (closing report)',
    ])
    const bodies = quarterlyProjectIncludes.map((i) => i.body).join(' ')
    expect(bodies).not.toMatch(/valued at/i)
    expect(quarterlyProjectIncludes[5].body).toMatch(/next-business-day/i)
    expect(quarterlyProjectIncludes[6].body).toMatch(/included closing report/i)
  })

  it('states one outcome in six weeks', () => {
    expect(quarterlyProjectScope).toMatch(/6 weeks/)
  })

  it('uses the value line without strike-through pricing', () => {
    expect(quarterlyValueLine).toMatch(/\$25,000/)
    expect(quarterlyValueLine).not.toMatch(/9,999|was \$|save \$/i)
  })

  it('uses the scoping call CTA', () => {
    expect(quarterlyScopingCtaLabel).toMatch(/scoping call/i)
  })

  it('points larger work to the project tier', () => {
    expect(quarterlyLargerProjectsNote).toMatch(/\$10,000–\$50,000/)
  })

  it('uses the standard start line on service pages', () => {
    expect(startWithQuarterlyLine).toBe(`Start with any one project for ${QUARTERLY_INITIATIVE_PRICE}.`)
  })
})