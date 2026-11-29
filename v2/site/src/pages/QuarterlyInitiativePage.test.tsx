import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import QuarterlyInitiativePage from './QuarterlyInitiativePage'

describe('QuarterlyInitiativePage', () => {
  it('renders sales hero, includes, protection, and scoping CTA', () => {
    render(<QuarterlyInitiativePage />)
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /one hard technology project/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/compared with companies like yours/i)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /what your \$9,500 project includes/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/comparable services, bought separately/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /see the sources/i })).toHaveAttribute('href', '/value-sources')
    expect(screen.getByRole('heading', { level: 2, name: /how we protect your investment/i })).toBeInTheDocument()
    expect(screen.queryByText(/proof before commitment/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/many teams continue/i)).not.toBeInTheDocument()
    const badge = screen.getByRole('link', {
      name: /Quarterly Initiative: \$9,500/i,
    })
    expect(badge).toHaveAttribute('href', '/quarterly-initiative')
    expect(screen.getAllByRole('link', { name: /book a free 30-minute scoping call/i })[0]).toHaveAttribute(
      'href',
      '/contact.html?interest=quarterly-initiative',
    )
  })
})