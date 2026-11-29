import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Shell from '../src/layout/Shell'
import type { NavPage } from '../src/components/Nav'
import ContactPage from '../src/pages/ContactPage'
import HomePage from '../src/pages/HomePage'
import LegacyArticlePage from '../src/pages/LegacyArticlePage'
import NotFoundPage from '../src/pages/NotFoundPage'
import ThanksPage from '../src/pages/ThanksPage'
import CaseStudiesPage from '../src/pages/CaseStudiesPage'
import ServicesPage from '../src/pages/ServicesPage'
import PricingPage from '../src/pages/PricingPage'
import QuarterlyInitiativePage from '../src/pages/QuarterlyInitiativePage'
import HandsOnHubPage from '../src/pages/HandsOnHubPage'
import ResilienceRecoveryPage from '../src/pages/ResilienceRecoveryPage'
import PerformanceScalePage from '../src/pages/PerformanceScalePage'
import SecurityHardeningPage from '../src/pages/SecurityHardeningPage'
import MonitoringPage from '../src/pages/MonitoringPage'
import AiPracticePage from '../src/pages/AiPracticePage'
import CloudMigrationPage from '../src/pages/CloudMigrationPage'
import ZeroTrustPage from '../src/pages/ZeroTrustPage'
import ValueSourcesPage from '../src/pages/ValueSourcesPage'
import TermsPage from '../src/pages/TermsPage'
import PrivacyPage from '../src/pages/PrivacyPage'
import AboutPage from '../src/pages/AboutPage'
import { pages, renderHead, type PageSeo } from '../src/seo'
import { htmlRootAttrs } from '../src/siteBuild'
import { renderBlog } from './render-blog.tsx'
import { blogPostPath } from '../src/blog/dates'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const dist = path.join(root, 'dist')

type Route = {
  out: string
  active: NavPage
  body: JSX.Element
  seo: PageSeo
}

function route(
  out: string,
  active: NavPage,
  body: JSX.Element,
): Route {
  const seo = pages[out]
  if (!seo) throw new Error(`Missing SEO config for ${out}`)
  return { out, active, body, seo }
}

const routes: Route[] = [
  route('index.html', 'home', <HomePage />),
  route('contact.html', 'contact', <ContactPage />),
  route('thanks.html', 'contact', <ThanksPage />),
  route('404.html', 'home', <NotFoundPage />),
  route('services.html', 'services', <ServicesPage />),
  route('pricing.html', 'pricing', <PricingPage />),
  route('quarterly-initiative/index.html', 'home', <QuarterlyInitiativePage />),
  route('hands-on/index.html', 'hands-on', <HandsOnHubPage />),
  route('resilience-and-recovery/index.html', 'hands-on', <ResilienceRecoveryPage />),
  route('performance-and-scale/index.html', 'hands-on', <PerformanceScalePage />),
  route('security-hardening/index.html', 'hands-on', <SecurityHardeningPage />),
  route('monitoring/index.html', 'hands-on', <MonitoringPage />),
  route('ai-practice/index.html', 'hands-on', <AiPracticePage />),
  route('cloud-migration/index.html', 'hands-on', <CloudMigrationPage />),
  route('zero-trust/index.html', 'hands-on', <ZeroTrustPage />),
  route('value-sources/index.html', 'home', <ValueSourcesPage />),
  route('terms/index.html', 'home', <TermsPage />),
  route('privacy/index.html', 'home', <PrivacyPage />),
  route('case-studies.html', 'case-studies', <CaseStudiesPage />),
  route('about.html', 'about', <AboutPage />),
  route(
    'insights.html',
    'insights',
    <LegacyArticlePage title="Insights" lead="Notes on architecture, cloud, and delivery.">
      <h2>Latest</h2>
      <p>
        <a href="/insights/cloud-architecture-trends.html">Cloud architecture trends for 2026</a>
      </p>
    </LegacyArticlePage>,
  ),
  route(
    'insights/cloud-architecture-trends.html',
    'insights',
    <LegacyArticlePage
      title="Cloud Architecture Trends for 2026 and Beyond"
      lead="Platform engineering, FinOps, and resilient multi-cloud patterns worth watching."
    >
      <p>
        Teams are investing in internal platforms, tightening cost visibility, and designing for
        failover across regions—not just availability zones. The best results come from small,
        measurable pilots rather than multi-year slide decks.
      </p>
      <p>
        <a href="/insights.html">Back to insights</a>
      </p>
    </LegacyArticlePage>,
  ),
  route(
    'security/index.html',
    'home',
    <LegacyArticlePage
      title="Security"
      lead="How I handle vulnerability reports for efortune.tech."
    >
      <p>
        Report security issues to{' '}
        <a href="mailto:hello@efortune.tech">hello@efortune.tech</a>. I respond as quickly as
        possible and coordinate disclosure with reporters.
      </p>
      <p>
        Looking for hands-on security hardening for your business? See{' '}
        <a href="/security-hardening">security roadmap and hardening services</a>.
      </p>
      <p>
        <a href="/security/acknowledgments.html">Security acknowledgments</a>
      </p>
    </LegacyArticlePage>,
  ),
  route(
    'security/acknowledgments.html',
    'home',
    <LegacyArticlePage title="Security acknowledgments" lead="Thank you to responsible reporters.">
      <p>No public acknowledgments yet. This page will list researchers who helped improve our security.</p>
      <p>
        <a href="/security/index.html">Security policy</a>
      </p>
    </LegacyArticlePage>,
  ),
]

function writePage({ out, active, body, seo }: Route) {
  const inner = renderToStaticMarkup(createElement(Shell, { active, children: body }))
  const scripts = [
    ...(seo.scripts ?? []).map((src) => `<script src="${src}"></script>`),
    ...(seo.moduleScripts ?? []).map(
      (src) => `<script type="module" src="${src}"></script>`,
    ),
  ].join('\n  ')
  const html = `<!DOCTYPE html>
<html ${htmlRootAttrs()}>
<head>
  ${renderHead(seo)}
</head>
<body class="bp-vt-root">
  ${inner}
  ${scripts}
</body>
</html>
`
  const file = path.join(dist, out)
  mkdirSync(path.dirname(file), { recursive: true })
  writeFileSync(file, html, 'utf8')
  console.log('wrote', out)
}

for (const r of routes) writePage(r)

const siteOrigin = process.env.SITE_ORIGIN ?? 'https://efortune.tech'
const { posts: blogPosts } = renderBlog(dist, path.join(root, 'site'), siteOrigin)

const sitemapUrls: string[] = []
for (const [file, seo] of Object.entries(pages)) {
  if (file === '404.html' || file === 'thanks.html') continue
  const loc = `${siteOrigin}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`
  sitemapUrls.push(`  <url><loc>${loc}</loc><changefreq>monthly</changefreq></url>`)
}
sitemapUrls.push(`  <url><loc>${siteOrigin}/blog/</loc><changefreq>weekly</changefreq></url>`)
for (const post of blogPosts) {
  const loc = `${siteOrigin}${blogPostPath(post.data.date)}`
  sitemapUrls.push(`  <url><loc>${loc}</loc><changefreq>monthly</changefreq></url>`)
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join('\n')}
</urlset>
`
writeFileSync(path.join(dist, 'sitemap.xml'), sitemap, 'utf8')
console.log('wrote sitemap.xml')
