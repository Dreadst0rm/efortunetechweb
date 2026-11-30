import QuarterlyInitiativeBadge from '../components/QuarterlyInitiativeBadge'
import QuarterlyInvestmentProtection from '../components/QuarterlyInvestmentProtection'
import QuarterlyProjectIncludes from '../components/QuarterlyProjectIncludes'
import EntityNotice from '../components/EntityNotice'
import {
  QUARTERLY_INITIATIVE_PRICE,
  quarterlyEligibility,
  quarterlyHeroHeadline,
  quarterlyHeroSubhead,
  quarterlyLargerProjectsNote,
  quarterlyScopingCtaAssurance,
  quarterlyScopingCtaLabel,
} from '../quarterlyInitiative'
import { freeOfferDisclosure, peerEvaluationDisclaimer } from '../legalCopy'

const CONTACT_BOOK = '/contact.html?interest=quarterly-initiative'

const initiatives = [
  {
    title: 'Safe AI adoption',
    body: 'Put AI to work where it pays off, with the guardrails that keep your data, your customers, and your reputation safe.',
  },
  {
    title: 'IT resilience',
    body: 'Find the weak points in your systems and build a setup built to stay available, with failover and tested restores.',
  },
  {
    title: 'Disaster recovery',
    body: "Know how you'll restore email, files, and critical systems, and test that the plan actually works.",
  },
  {
    title: 'Performance and scale',
    body: "Speed up what's slow, and get ready for growth before it breaks what you have.",
  },
  {
    title: 'Cloud',
    body: 'Stop overpaying for cloud services, fix what keeps breaking, and build a setup that grows with you instead of against you.',
  },
  {
    title: 'Digital transformation',
    body: 'Replace manual workarounds and aging tools with systems that save your team hours every week.',
  },
  {
    title: 'Security',
    body: 'Close the gaps attackers look for first, with protections sized for a company like yours, not a global enterprise.',
  },
  {
    title: 'Vendor and IT spend',
    body: "See exactly what you're paying for, cut what you don't use, and get better terms on what you keep.",
  },
] as const

const processSteps = [
  {
    title: 'Scoping call',
    body: 'We confirm which lineup project fits, draft the written scope, outcome, and price, and schedule week one.',
  },
  {
    title: 'Sign acceptance and kick off',
    body: 'You sign the acceptance test in week one. We align with your team or MSP on who does what—no surprise scope.',
  },
  {
    title: 'Deliver within 6 weeks',
    body: 'We work hands-on with your team until the agreed outcome is built, verified, and ready to hand off.',
  },
  {
    title: 'Handoff and peer evaluation',
    body: 'We deliver runbooks, executive readout, 30-day support, and the included industry peer evaluation closing report.',
  },
] as const

export default function QuarterlyInitiativePage() {
  return (
    <div className="bp-page qi-page">
      <section className="bp-hero qi-page__hero" aria-labelledby="qi-hero-title">
        <div className="bp-hero__bg" aria-hidden="true" />
        <div className="bp-hero__content">
          <div className="bp-title-frame">
            <h1 id="qi-hero-title" className="bp-title">
              {quarterlyHeroHeadline}
            </h1>
          </div>
          <QuarterlyInitiativeBadge />
          <p className="bp-sub">{quarterlyHeroSubhead}</p>
          <p className="bp-inline-cta">
            <a href="/hands-on">See expertise that&apos;s hard to hire</a>
          </p>
          <div className="bp-hero__actions" aria-label="Primary actions">
            <a className="bp-hero__btn bp-hero__btn--primary" href={CONTACT_BOOK}>
              {quarterlyScopingCtaLabel}
            </a>
            <a className="bp-hero__btn bp-hero__btn--secondary" href="#qi-process">
              See how it works
            </a>
          </div>
          <p className="qi-hero-assurance">{quarterlyScopingCtaAssurance}</p>
          <p className="qi-hero-assurance">{freeOfferDisclosure}</p>
        </div>
      </section>

      <article className="bp-article qi-page__body">
        <section className="qi-section">
          <QuarterlyProjectIncludes showValueLine />
          <p className="qi-value-footnote qi-peer-disclaimer">{peerEvaluationDisclaimer}</p>
          <p className="qi-footnote">{quarterlyLargerProjectsNote}</p>
        </section>

        <section className="qi-section">
          <QuarterlyInvestmentProtection />
        </section>

        <section className="qi-section" aria-labelledby="qi-initiatives-title">
          <h2 id="qi-initiatives-title">Choose your project</h2>
          <p className="bp-lead">
            Examples you can tackle in one 6-week project—or{' '}
            <a href="/hands-on">browse the full hands-on lineup</a>.
          </p>
          <div className="qi-initiative-grid">
            {initiatives.map((item) => (
              <article key={item.title} className="bp-service-card qi-initiative-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="qi-section" id="qi-process" aria-labelledby="qi-process-title">
          <h2 id="qi-process-title">How it works</h2>
          <ol className="qi-process-list">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="qi-process-list__step" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="qi-section qi-section--cta" aria-labelledby="qi-cta-title">
          <h2 id="qi-cta-title">Ready to scope your project?</h2>
          <p className="bp-lead">
            {QUARTERLY_INITIATIVE_PRICE}. {quarterlyEligibility} Includes assessment, roadmap, delivery, executive
            readout, runbooks, support, and the closing industry peer evaluation.
          </p>
          <p>
            <a className="bp-hero__btn bp-hero__btn--primary" href={CONTACT_BOOK}>
              {quarterlyScopingCtaLabel}
            </a>
          </p>
          <p className="qi-hero-assurance">{quarterlyScopingCtaAssurance}</p>
        </section>
        <EntityNotice />
      </article>
    </div>
  )
}