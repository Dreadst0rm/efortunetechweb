import {
  quarterlyInvestmentProtectionHeading,
  quarterlyInvestmentProtectionItems,
  quarterlyInvestmentProtectionShort,
  quarterlyWhatWeDoNotPromise,
} from '../quarterlyInitiative'

type Variant = 'full' | 'short'

export default function QuarterlyInvestmentProtection({ variant = 'full' }: { variant?: Variant }) {
  if (variant === 'short') {
    return (
      <div className="qi-protection qi-protection--short">
        <h3 className="qi-protection__title">{quarterlyInvestmentProtectionHeading}</h3>
        <ul className="qi-protection__list">
          {quarterlyInvestmentProtectionShort.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <section className="qi-protection" aria-labelledby="qi-protection-title">
      <h2 id="qi-protection-title">{quarterlyInvestmentProtectionHeading}</h2>
      <ul className="qi-protection__list">
        {quarterlyInvestmentProtectionItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3 className="qi-protection__subtitle">What we don&apos;t promise</h3>
      <ul className="qi-protection__list qi-protection__list--muted">
        {quarterlyWhatWeDoNotPromise.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}