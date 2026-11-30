import { describe, expect, it } from 'vitest'
import {
  QUARTERLY_INITIATIVE_PRICE,
  quarterlyEligibility,
  quarterlyLargerProjectsNote,
  quarterlyProjectIncludes,
  quarterlyInvestmentProtectionItems,
  quarterlyScopingCtaLabel,
  quarterlyValueLine,
  startWithQuarterlyLine,
} from './quarterlyInitiative'

describe('quarterlyInitiative copy', () => {
  it('lists seven included project deliverables', () => {
    const titles = quarterlyProjectIncludes.map((i) => i.title)
    expect(titles).toHaveLength(7)
    const bodies = quarterlyProjectIncludes.map((i) => i.body).join(' ')
    expect(bodies).not.toMatch(/valued at/i)
    expect(quarterlyProjectIncludes[5].body).toMatch(/next-business-day/i)
    expect(quarterlyProjectIncludes[5].body).toMatch(/defect fixes/i)
    expect(quarterlyProjectIncludes[5].body).not.toMatch(/5.hour/i)
    expect(quarterlyInvestmentProtectionItems.join(' ')).not.toMatch(/5.hour/i)
    expect(quarterlyProjectIncludes[6].body).toMatch(/NIST CSF/i)
  })

  it('states eligibility once', () => {
    expect(quarterlyEligibility).toMatch(/6 weeks of kickoff/)
    expect(startWithQuarterlyLine).toContain(quarterlyEligibility)
  })

  it('uses comparable-services value line without strike-through pricing', () => {
    expect(quarterlyValueLine).toMatch(/above \$25,000/)
    expect(quarterlyValueLine).not.toMatch(/9,999|was \$|save \$|bought separately, that is more/i)
  })

  it('uses the scoping call CTA', () => {
    expect(quarterlyScopingCtaLabel).toMatch(/scoping call/i)
  })

  it('points larger work to the project tier', () => {
    expect(quarterlyLargerProjectsNote).toMatch(/\$10,000–\$50,000/)
  })

  it('uses price in start line', () => {
    expect(startWithQuarterlyLine).toContain(QUARTERLY_INITIATIVE_PRICE)
  })
})