import { entityNotice } from '../legalCopy'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <strong>efortune.tech</strong>
          <p>
            Fractional CIO and vCIO services for companies of 50 to 2,000 employees. Together we decide
            where your technology money goes so it grows the business.
          </p>
          <p className="site-footer__entity">{entityNotice}</p>
        </div>
        <div>
          <strong>Company</strong>
          <ul>
            <li>
              <a href="/about.html">About</a>
            </li>
            <li>
              <a href="/services.html">Services</a>
            </li>
            <li>
              <a href="/hands-on">Hands-on</a>
            </li>
            <li>
              <a href="/pricing.html">Pricing</a>
            </li>
            <li>
              <a href="/quarterly-initiative">Quarterly Initiative</a>
            </li>
            <li>
              <a href="/case-studies.html">Case studies</a>
            </li>
            <li>
              <a href="/insights.html">Insights</a>
            </li>
            <li>
              <a href="/blog/">Blog</a>
            </li>
          </ul>
        </div>
        <div>
          <strong>Legal</strong>
          <ul>
            <li>
              <a href="/terms">Terms</a>
            </li>
            <li>
              <a href="/privacy">Privacy</a>
            </li>
          </ul>
        </div>
        <div>
          <strong>Contact</strong>
          <p>Chicago, Illinois</p>
          <p>
            <a href="mailto:hello@efortune.tech">hello@efortune.tech</a>
          </p>
        </div>
      </div>
      <p className="site-footer__bottom">© 2026 efortune.tech. All rights reserved.</p>
    </footer>
  )
}