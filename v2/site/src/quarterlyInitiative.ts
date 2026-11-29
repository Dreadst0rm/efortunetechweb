/** Shared Quarterly Initiative ($9,500) copy — one project from the hands-on lineup. */

export const QUARTERLY_INITIATIVE_PRICE = '$9,500'

export const quarterlyEligibility =
  'One agreed-upon outcome, one environment, delivered within 6 weeks of kickoff. Larger, multi-environment, or regulated scopes are scoped separately.'

/** Shorter line for the home-page badge where space is tight; full text lives on QI and pricing. */
export const quarterlyEligibilityBadgeLine =
  'One outcome, one environment, 6 weeks from kickoff. Larger scopes quoted separately.'

export const quarterlyEligibilitySeo =
  'One outcome, one environment, 6 weeks from kickoff; larger scopes quoted separately.'

export const quarterlyHeroHeadline = `One hard technology project. Finished, handed off, and compared with companies like yours. ${QUARTERLY_INITIATIVE_PRICE}.`

export const quarterlyHeroSubhead =
  'Choose one: AI as a practice, technology direction, a cloud move, zero trust to replace your VPN, or a 3–5 year security plan. We agree the outcome in writing, deliver it, hand your team the runbooks, and close with a peer evaluation. No long-term contract.'

export const quarterlyScopingCtaLabel = 'Book a free 30-minute scoping call'

export const quarterlyScopingCtaAssurance =
  'You’ll know the scope, the outcome and the price in writing before any work starts.'

export const quarterlyProjectIncludesHeading = `What your ${QUARTERLY_INITIATIVE_PRICE} project includes`

export const quarterlyValueLine =
  'Comparable services, bought separately, typically start above $25,000 for a project like this.'

export const quarterlyValueFootnote =
  'Based on 2026 published prices for comparable assessment, roadmap, delivery, and support services from US providers, using the low end of each range, for one defined outcome at a company of up to about 150 employees. It is not a former price of ours. Your scope may cost more or less.'

export const quarterlyPeerEvaluationBody =
  'A written peer evaluation: how your setup compares with practices common among similar-size companies in your industry, based on established frameworks such as NIST CSF and CIS Controls and public benchmark sources, with our assessment of where you stand and what to prioritize.'

export const quarterlyProjectIncludes = [
  {
    title: 'Current-state assessment',
    body: 'We review the systems, risks and gaps that matter for the chosen outcome.',
  },
  {
    title: 'Roadmap',
    body: 'A prioritized plan (near-term fixes through 3–5 year direction) with owners and sequencing.',
  },
  {
    title: 'Defined-outcome delivery',
    body: 'One agreed success outcome, built and verified within the 6-week project window.',
  },
  {
    title: 'Executive readout',
    body: 'A leadership/board-ready briefing of findings, decisions and next steps.',
  },
  {
    title: 'Runbooks and knowledge transfer',
    body: 'Documentation and a handoff session so your team or MSP can run what was built.',
  },
  {
    title: '30 days of post-delivery support',
    body: 'Defect fixes in what we delivered at no charge, plus up to 5 hours of support (questions and small adjustments) with next-business-day response—for 30 days after handoff.',
  },
  {
    title: 'Industry peer evaluation (closing report)',
    body: `${quarterlyPeerEvaluationBody}`,
  },
] as const

/** Short labels for pricing glance and hub. */
export const quarterlyProjectIncludesShort = quarterlyProjectIncludes.map((item) => item.title)

export const quarterlyInvestmentProtectionHeading = 'How we protect your investment'

export const quarterlyInvestmentProtectionPreamble =
  'These are payment and refund terms, not a promise of results. Terms apply and are set out in your written scope.'

export const quarterlyFeeAndTimingNote =
  'The fee covers our work. Third-party licenses, cloud usage, hardware, and vendor fees are billed to you separately and listed in the written scope. The 6-week window starts at kickoff and assumes timely access and decisions from your team.'

export const quarterlyInvestmentProtectionItems = [
  'Payment in three parts: $3,800 to start, $2,850 at mid-point, and $2,850 only when you sign acceptance.',
  'Tell us in writing by the end of week one that it isn’t a fit and you pay at most $1,500 for discovery; we refund the rest within 10 business days.',
  'We agree the pass/fail acceptance test in writing in week one. If delivery does not pass after two rounds of fixes, you do not pay the final $2,850 (your maximum total payment is $6,650).',
  'If we miss the agreed delivery date by more than 10 business days for reasons within our control, you receive a one-time $1,000 credit toward future work, valid for 12 months and not redeemable for cash.',
  'For 30 days after handoff we correct defects in what we delivered at no charge. Separate from that, you get up to 5 hours of support (questions and small adjustments) with a next-business-day response.',
] as const

export const quarterlyInvestmentProtectionShort = [
  'Three-part payment ($3,800 / $2,850 / $2,850 on acceptance)',
  'Week-one fit exit (max $1,500 for discovery)',
  'Written acceptance test; two fix rounds',
  '$1,000 credit if we run 10+ business days late (12 months)',
  'Defect fixes plus 5 hours support for 30 days',
] as const

export const quarterlyWhatWeDoNotPromise = [
  'A specific ROI',
  'Insurance coverage or premium changes',
  'Compliance or audit outcomes',
  'Breach-proof systems',
] as const

export const startWithQuarterlyLine = `Quarterly Initiative: ${QUARTERLY_INITIATIVE_PRICE}. ${quarterlyEligibility}`

export const quarterlyNoContract = 'No long-term contract.'

export const quarterlyLargerProjectsNote =
  'Multi-part or larger scopes are quoted on the project tier ($10,000–$50,000 total).'

export const quarterlyPricingBlurb = `Hands-on lineup project at ${QUARTERLY_INITIATIVE_PRICE}. ${quarterlyEligibilitySeo} Assessment, roadmap, verified delivery, executive readout, runbooks, support, and included peer evaluation closing report.`