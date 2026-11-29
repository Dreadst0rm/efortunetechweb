import EntityNotice from '../components/EntityNotice'

export default function TermsPage() {
  return (
    <article className="bp-article bp-legal-page">
      <header>
        <h1>Website terms</h1>
        <p className="bp-lead">Last updated November 27, 2026</p>
      </header>
      <EntityNotice />

      <section>
        <h2>Informational summary</h2>
        <p>
          This website describes services offered by Efortune LLC. It is a summary for convenience, not a
          contract. When we work together, a signed master services agreement and statement of work control
          over what we deliver, fees, timelines, and refund terms.
        </p>
      </section>

      <section>
        <h2>No legal, audit, or insurance advice</h2>
        <p>
          Nothing on this site is legal, tax, audit, or insurance advice. We do not sell or negotiate
          insurance. Descriptions of security, compliance, or peer comparisons reflect our professional
          services only and are not certifications or promises of outcomes.
        </p>
      </section>

      <section>
        <h2>Keystone and Resilience Snapshot</h2>
        <p>
          The free Keystone check and Resilience Snapshot use only information you submit and publicly
          available data. They are passive checks and do not involve testing that requires your permission
          or access to your systems. Results are informational.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>
          These website terms are governed by the laws of the State of Illinois, without regard to
          conflict-of-law rules.
        </p>
      </section>

      <p>
        Questions: <a href="mailto:hello@efortune.tech">hello@efortune.tech</a> ·{' '}
        <a href="/privacy">Privacy Policy</a>
      </p>
    </article>
  )
}