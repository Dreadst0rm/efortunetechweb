import EntityNotice from '../components/EntityNotice'
import { HandsOnLadder, HandsOnPageActions, HowIWorkStrip } from '../components/HandsOnShared'
import { cyberInsuranceReference } from '../handsOn'
import {
  cisaReferenceNote,
  complianceDependsOnOrg,
  complianceEvidenceSummary,
  cyberInsuranceReadinessSummary,
  insuranceBrokerDisclosure,
  securityRiskDisclaimer,
} from '../legalCopy'
import { quarterlyNoContract, startWithQuarterlyLine } from '../quarterlyInitiative'

export default function SecurityHardeningPage() {
  return (
    <div className="bp-page ho-page">
      <section className="bp-hero ho-page__hero" aria-labelledby="sh-hero-title">
        <div className="bp-hero__bg" aria-hidden="true" />
        <div className="bp-hero__content">
          <div className="bp-title-frame">
            <h1 id="sh-hero-title" className="bp-title">
              Cybersecurity risk reduction and a 3–5 year security roadmap.
            </h1>
          </div>
          <p className="bp-sub">
            Near-term hardening plus a written security roadmap for the next 3–5 years—identity, backups,
            patching, and separate credentials per service. Measured steps that reduce risk and help you answer
            tough questions from leadership and assessors.
          </p>
          <HandsOnPageActions />
        </div>
      </section>

      <article className="bp-article">
        <section aria-labelledby="sh-roadmap-title">
          <h2 id="sh-roadmap-title">The 3–5 year roadmap</h2>
          <p>
            A slide deck is not a plan. You get a phased roadmap: what to fix this quarter, what to fund next
            year, and what “good” looks like in 3–5 years—aligned to how your business actually runs, not a
            generic enterprise checklist.
          </p>
          <ul>
            <li>Prioritized controls by risk and effort—not everything at once.</li>
            <li>Owner, budget band, and success measures for each phase.</li>
            <li>Incident response and recovery steps your team can rehearse.</li>
            <li>Email and domain protection with Keystone where it fits your size.</li>
          </ul>
        </section>

        <section aria-labelledby="sh-now-title">
          <h2 id="sh-now-title">Near-term hardening (first project)</h2>
          <ul>
            <li>Sign-in and access: stronger authentication, least privilege, and break-glass that is tested.</li>
            <li>Backups designed so a single compromised account cannot erase every copy.</li>
            <li>Patch and configuration drift under control with evidence you can show an assessor.</li>
            <li>One credential set per service—no shared admin passwords across the stack.</li>
          </ul>
          <p>
            <strong>{startWithQuarterlyLine}</strong> {quarterlyNoContract}{' '}
            <strong>Larger or regulated scopes:</strong> $10,000–$20,000 depending on environment complexity.{' '}
            <a href="/quarterly-initiative">Quarterly Initiative details</a>.
          </p>
        </section>

        <section aria-labelledby="sh-insurance-title">
          <h2 id="sh-insurance-title">Cyber insurance readiness</h2>
          <p className="bp-disclosure">{insuranceBrokerDisclosure}</p>
          <p>{cyberInsuranceReadinessSummary}</p>
          <p>Insurers commonly ask about practices such as:</p>
          <ul>
            <li>Multi-factor authentication for email, remote access, and privileged accounts</li>
            <li>Offline, immutable, or otherwise protected backups—and restore tests on a schedule</li>
            <li>Endpoint protection and timely patching</li>
            <li>Privileged access management and separation of duties</li>
            <li>A written incident response plan your team has reviewed</li>
          </ul>
          <p>{complianceDependsOnOrg}</p>
          <p>
            For general guidance on baseline practices, see{' '}
            <a href={cyberInsuranceReference.href} rel="noopener noreferrer">
              {cyberInsuranceReference.label}
            </a>
            . {cisaReferenceNote}
          </p>
          <p>
            <a className="bp-cta-link" href="/contact.html?interest=cyber-insurance-readiness">
              Talk about cyber insurance readiness
            </a>
          </p>
        </section>

        <p className="bp-disclosure">{securityRiskDisclaimer}</p>
        <p>{complianceEvidenceSummary}</p>

        <HowIWorkStrip />
        <HandsOnLadder />
        <EntityNotice />

        <section aria-labelledby="sh-cta-title">
          <h2 id="sh-cta-title">See the gaps</h2>
          <p className="bp-lead">Start with a free Resilience Snapshot, then scope the roadmap and first project in writing.</p>
          <HandsOnPageActions />
        </section>
      </article>
    </div>
  )
}