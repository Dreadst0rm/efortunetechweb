/** Shared CTAs and ladder copy for hands-on service pages. */

import { QUARTERLY_INITIATIVE_PRICE, quarterlyEligibility } from './quarterlyInitiative'
import { outageContextLine } from './legalCopy'

export const RESILIENCE_SNAPSHOT_HREF = '/contact.html?interest=resilience-snapshot'

export const primaryCta = {
  label: 'Book a free Resilience Snapshot',
  href: RESILIENCE_SNAPSHOT_HREF,
} as const

export const secondaryCta = {
  label: 'See what’s hard to hire',
  href: '/hands-on',
} as const

export const hardToHireOutcomes = [
  {
    id: 'stability',
    title: 'Stability',
    body: 'Systems built to stay available, costs stay predictable, and your team is not fighting the same fire every week.',
  },
  {
    id: 'security',
    title: 'Security',
    body: 'Fewer open doors, evidence you can show an auditor or insurer, and a plan that outlasts this year’s tools.',
  },
  {
    id: 'scalability',
    title: 'Scalability',
    body: 'Growth does not slow the business down—capacity, cloud spend, and architecture keep pace.',
  },
  {
    id: 'resiliency',
    title: 'Resiliency',
    body: 'When something fails—a provider, a site, or a bad deploy—you know how to restore and keep working.',
  },
] as const

export type HubOfferLink =
  | { type: 'page'; href: string; label: string }
  | { type: 'contact'; interest: string; label: string }

export const hubPrimaryOffers = [
  {
    id: 'ai-practice',
    title: 'AI as a practice',
    outcomes: ['scalability', 'stability'] as const,
    summary:
      'Help your company set up AI as an ongoing capability: use-case selection, guardrails for data handling and acceptable use, governance, and measuring results.',
    links: [{ type: 'page', href: '/ai-practice', label: 'AI as a practice' }] as const satisfies readonly HubOfferLink[],
  },
  {
    id: 'technology-direction',
    title: 'Technology direction',
    outcomes: ['stability'] as const,
    summary:
      `A senior roadmap and decision-making partner when you do not have a full-time CIO or CTO—or start a Quarterly Initiative project at ${QUARTERLY_INITIATIVE_PRICE} when scope fits.`,
    links: [
      { type: 'page', href: '/pricing.html', label: 'Fractional and advisory pricing' },
      { type: 'page', href: '/quarterly-initiative', label: 'Quarterly Initiative' },
      { type: 'contact', interest: 'technology-direction', label: 'Talk about technology direction' },
    ] as const satisfies readonly HubOfferLink[],
  },
  {
    id: 'cloud-migration',
    title: 'Cloud moves',
    outcomes: ['scalability', 'resiliency'] as const,
    summary:
      'Planning and leading migration and consolidation to cloud—with cost control, failover, and a team that knows how to run what you land.',
    links: [{ type: 'page', href: '/cloud-migration', label: 'Cloud migration and consolidation' }] as const satisfies readonly HubOfferLink[],
  },
  {
    id: 'zero-trust',
    title: 'Zero trust access (replace the VPN)',
    outcomes: ['security', 'stability'] as const,
    summary:
      'Identity-based access to apps instead of a wide-open VPN—fewer standing doors, better remote-work experience, vendor-neutral design.',
    links: [{ type: 'page', href: '/zero-trust', label: 'Zero trust access' }] as const satisfies readonly HubOfferLink[],
  },
  {
    id: 'security-roadmap',
    title: 'Cybersecurity risk reduction and a 3–5 year security roadmap',
    outcomes: ['security'] as const,
    summary:
      'Near-term hardening plus a written security roadmap for the next 3–5 years—including cyber insurance readiness work on the controls insurers commonly ask about.',
    links: [
      { type: 'page', href: '/security-hardening', label: 'Security roadmap and hardening' },
      { type: 'contact', interest: 'cyber-insurance-readiness', label: 'Cyber insurance readiness' },
    ] as const satisfies readonly HubOfferLink[],
  },
] as const

export const handsOnTechnicalPages = [
  {
    href: '/resilience-and-recovery',
    label: 'Resilience & recovery',
    blurb: 'Backups, restore testing, and runbooks when a provider or site fails.',
    outcomes: ['resiliency'] as const,
  },
  {
    href: '/performance-and-scale',
    label: 'Performance & scale',
    blurb: 'Load-test-and-fix before growth breaks what you have.',
    outcomes: ['scalability'] as const,
  },
  {
    href: '/monitoring',
    label: 'Monitoring',
    blurb: 'Catch email and domain problems early—with limits on what Keystone checks.',
    outcomes: ['stability'] as const,
  },
] as const

export const engagementLadder = [
  {
    step: '1',
    title: 'Free Resilience Snapshot',
    body: 'A free 30-minute scoping call plus a one-time passive check of two public pages you name—no obligation.',
    cta: primaryCta,
  },
  {
    step: '2',
    title: 'Fixed-price project',
    body: 'Written scope, weekly demo, and a plain-English report with a technical appendix. You know the price before work starts.',
    cta: secondaryCta,
  },
  {
    step: '3',
    title: 'Ongoing',
    body: 'Keystone monitoring for email and domain health, or an advisory or fractional CIO retainer when you want a leader on call.',
    cta: { label: 'Talk about ongoing support', href: '/contact.html?interest=advisory-retainer' },
  },
] as const

export const howIWorkStrip = [
  { title: 'Fixed price', body: 'Scope and fee agreed in writing before kickoff.' },
  { title: 'Written scope', body: 'No surprise deliverables—every outcome is listed up front.' },
  { title: 'Weekly demo', body: 'You see progress every week, not a big reveal at the end.' },
  {
    title: 'No shared passwords',
    body: 'Every service gets its own credentials—no one “admin password” for everything.',
  },
  {
    title: 'Plain-English report',
    body: 'Executive summary your leadership can read, plus a technical appendix for your team.',
  },
] as const

export const hubComparisonRows = [
  {
    need: 'Need one problem solved?',
    offer: 'Fixed project',
    price: 'Multi-part or larger scopes: $10,000–$50,000',
  },
  {
    need: 'One outcome that fits the Quarterly Initiative?',
    offer: 'Quarterly Initiative',
    price: `${QUARTERLY_INITIATIVE_PRICE} — ${quarterlyEligibility} Includes list and peer evaluation closing report.`,
  },
  {
    need: 'Need a technology leader on call?',
    offer: 'Advisory or fractional CIO / CTO',
    price: '$2,500–$4,500/mo advisory · $4,000–$12,000/mo fractional',
  },
  {
    need: 'Short, well-defined tasks',
    offer: 'Hourly',
    price: '$150–$450/hour (available for short, well-defined tasks)',
  },
] as const

/** Verified news sources for outage references on public pages. */
export { outageContextLine }

export const outageReferences = [
  {
    label: 'Guardian — UniSuper Google Cloud outage, May 2024',
    href: 'https://www.theguardian.com/australia-news/article/2024/may/09/unisuper-google-cloud-issue-account-access',
  },
  {
    label: 'Reuters — CrowdStrike-related global outage, July 2024',
    href: 'https://www.reuters.com/technology/crowdstrike-says-actively-working-with-customers-impacted-by-outage-2024-07-19/',
  },
] as const

/** General reference for controls insurers often ask about (not a promise of coverage). */
export const cyberInsuranceReference = {
  label: 'CISA — cybersecurity best practices',
  href: 'https://www.cisa.gov/topics/cybersecurity-best-practices',
} as const