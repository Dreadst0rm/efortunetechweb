import {
  quarterlyFeeAndTimingNote,
  quarterlyInvestmentProtectionHeading,
  quarterlyInvestmentProtectionItems,
  quarterlyInvestmentProtectionPreamble,
  quarterlyInvestmentProtectionShort,
  quarterlyWhatWeDoNotPromise,
} from '../quarterlyInitiative'

type Variant = 'full' | 'short'

const PROTECTION_ANCHOR = 'investment-protection'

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
        <p className="qi-protection__link">
          <a href={`/quarterly-initiative#${PROTECTION_ANCHOR}`}>
            Terms and what we don&apos;t promise: see the Quarterly Initiative page
          </a>
        </p>
      </div>
    )
  }

  return (
    <section
      className="qi-protection"
      id={PROTECTION_ANCHOR}
      aria-labelledby="qi-protection-title"
    >
      <h2 id="qi-protection-title">{quarterlyInvestmentProtectionHeading}</h2>
      <p>{quarterlyInvestmentProtectionPreamble}</p>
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
      <p className="qi-fee-note">{quarterlyFeeAndTimingNote}</p>
    </section>
  )
}