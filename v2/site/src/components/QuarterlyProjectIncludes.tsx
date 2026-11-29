import {
  QUARTERLY_INITIATIVE_PRICE,
  quarterlyNoContract,
  quarterlyProjectIncludes,
  quarterlyProjectIncludesHeading,
  quarterlyEligibility,
  quarterlyValueFootnote,
  quarterlyValueLine,
} from '../quarterlyInitiative'

type Variant = 'full' | 'short'

export default function QuarterlyProjectIncludes({
  variant = 'full',
  showNoContract = false,
  showValueLine = false,
  showScope = false,
}: {
  variant?: Variant
  showNoContract?: boolean
  showValueLine?: boolean
  showScope?: boolean
}) {
  if (variant === 'short') {
    return (
      <div className="qi-includes qi-includes--short">
        <p className="qi-includes__kicker">
          <strong>{QUARTERLY_INITIATIVE_PRICE}</strong> — {quarterlyEligibility}
        </p>
        <p className="qi-includes__kicker">Includes:</p>
        {showScope ? null : null}
        <ul className="qi-includes__short-list">
          {quarterlyProjectIncludes.map((item) => (
            <li key={item.title}>{item.title}</li>
          ))}
        </ul>
        {showNoContract && <p className="qi-includes__note">{quarterlyNoContract}</p>}
      </div>
    )
  }

  return (
    <section className="qi-includes" aria-labelledby="qi-includes-title">
      <h2 id="qi-includes-title">{quarterlyProjectIncludesHeading}</h2>
      <p className="qi-includes__scope">{quarterlyEligibility}</p>
      <div className={showValueLine ? 'qi-includes__split' : undefined}>
        <ol className="qi-offer-list">
          {quarterlyProjectIncludes.map((item) => (
            <li key={item.title}>
              <strong>{item.title}:</strong> {item.body}
            </li>
          ))}
        </ol>
        {showValueLine ? (
          <aside className="qi-includes__value" aria-label="Comparable pricing">
            <p className="qi-includes__value-line">{quarterlyValueLine}</p>
            <p className="qi-value-footnote">
              {quarterlyValueFootnote}{' '}
              <a href="/value-sources">See the sources</a>.
            </p>
          </aside>
        ) : null}
      </div>
      {showNoContract && <p className="qi-includes__note">{quarterlyNoContract}</p>}
    </section>
  )
}