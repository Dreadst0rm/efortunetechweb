import EntityNotice from '../components/EntityNotice'

export default function PrivacyPage() {
  return (
    <article className="bp-article bp-legal-page">
      <header>
        <h1>Privacy policy</h1>
        <p className="bp-lead">Last updated November 27, 2026</p>
      </header>
      <EntityNotice />

      <section>
        <h2>What we collect</h2>
        <p>
          When you use the contact form, we collect the fields you submit (such as name, email, company,
          message, and interest). When you run Keystone or name domains for a Resilience Snapshot, we
          process the domains you provide to perform the check.
        </p>
      </section>

      <section>
        <h2>How we use it</h2>
        <p>
          We use this information to respond to inquiries, perform requested checks, deliver services, and
          improve how we communicate with prospective clients.
        </p>
      </section>

      <section>
        <h2>Sharing and sale</h2>
        <p>We do not sell your personal information.</p>
      </section>

      <section>
        <h2>Retention and deletion</h2>
        <p>
          We keep contact and project records as long as needed for our business and legal obligations. To
          request deletion of information you submitted, email{' '}
          <a href="mailto:hello@efortune.tech">hello@efortune.tech</a>.
        </p>
      </section>

      <section>
        <h2>Security</h2>
        <p>
          We use reasonable safeguards to protect information you share, though no system is completely
          secure.
        </p>
      </section>

      <p>
        <a href="/terms">Terms</a> · <a href="/contact.html">Contact</a>
      </p>
    </article>
  )
}