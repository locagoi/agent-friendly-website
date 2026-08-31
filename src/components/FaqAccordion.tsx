import { useState } from 'react'

type FaqItem = { question: string; answer: string }

/**
 * Example of an "island": the only JavaScript this starter ships to the
 * browser, and only on pages that render this component. Everything else
 * on the site is plain static HTML.
 */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={item.question} className="py-4">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between text-left font-medium"
              style={{ color: 'var(--color-ink)' }}
            >
              {item.question}
              <span aria-hidden="true">{isOpen ? '–' : '+'}</span>
            </button>
            {isOpen && (
              <p className="mt-2 text-sm" style={{ color: 'var(--color-muted)' }}>
                {item.answer}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
