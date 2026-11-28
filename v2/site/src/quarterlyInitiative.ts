/** Shared Quarterly Initiative ($9,500) copy — one project from the hands-on lineup. */

export const QUARTERLY_INITIATIVE_PRICE = '$9,500'

export const quarterlyHeroHeadline = `One hard technology project. Finished, handed off, and measured against your peers. ${QUARTERLY_INITIATIVE_PRICE}.`

export const quarterlyHeroSubhead =
  'Choose one: AI as a practice, technology direction, a cloud move, zero trust to replace your VPN, or a 3–5 year security plan. We agree the outcome in writing, deliver it, hand your team the runbooks, and close with a peer evaluation. No long-term contract.'

export const quarterlyScopingCtaLabel = 'Book a free 30-minute scoping call'

export const quarterlyScopingCtaAssurance =
  'You’ll know the scope, the outcome and the price in writing before any work starts.'

export const quarterlyProjectScope =
  'Each project covers one agreed-upon outcome, delivered within 6 weeks.'

export const quarterlyProjectIncludesHeading = `What your ${QUARTERLY_INITIATIVE_PRICE} project includes`

export const quarterlyValueLine =
  'Bought separately, that is more than $25,000. Your project is $9,500.'

export const quarterlyValueFootnote =
  'Based on typical published rates for comparable assessment, roadmap, delivery and support work when bought separately.'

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
    body: 'Next-business-day response, up to 5 hours total, for 30 days after handoff.',
  },
  {
    title: 'Industry peer evaluation (closing report)',
    body: 'How you compare with peer companies and competitors and how ready you are for the future—an included closing report.',
  },
] as const

/** Short labels for pricing glance and hub. */
export const quarterlyProjectIncludesShort = quarterlyProjectIncludes.map((item) => item.title)

export const quarterlyInvestmentProtectionHeading = 'How we protect your investment'

export const quarterlyInvestmentProtectionItems = [
  'Payment in three parts: $3,800 to start, $2,850 at mid-point, $2,850 on acceptance.',
  'Week-one fit exit: if it isn’t a fit after week one, you pay at most $1,500 for discovery and the rest is refunded.',
  'An acceptance test signed in week one. If delivery still doesn’t pass it after two fix rounds, the final $2,850 is refunded.',
  'A $1,000 credit toward future work if delivery runs more than 10 business days late because of us.',
  'Free fixes for 30 days after handoff.',
] as const

export const quarterlyInvestmentProtectionShort = [
  'Three-part payment ($3,800 / $2,850 / $2,850)',
  'Week-one fit exit (max $1,500 for discovery)',
  'Signed acceptance test with two fix rounds',
  '$1,000 credit if we run 10+ business days late',
  'Free fixes for 30 days',
] as const

export const quarterlyWhatWeDoNotPromise = [
  'A specific ROI',
  'Insurance coverage or premium changes',
  'Compliance or audit outcomes',
  'Breach-proof systems',
] as const

export const startWithQuarterlyLine = `Start with any one project for ${QUARTERLY_INITIATIVE_PRICE}.`

export const quarterlyNoContract = 'No long-term contract.'

export const quarterlyLargerProjectsNote =
  'Larger multi-part projects are scoped separately on the project tier ($10,000–$50,000 total).'

export const quarterlyPricingBlurb =
  'Any one project from the hands-on lineup: one outcome in 6 weeks, assessment, roadmap, verified delivery, executive readout, runbooks and handoff, 30-day support, and included industry peer evaluation closing report.'