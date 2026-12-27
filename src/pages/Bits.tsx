import { ArrowRight, Code } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { BITS, BITS_COPY, type Bit } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export const bitTone = (category: Bit['category']) => (category === 'Laravel' ? 'cyan' : 'yellow')

const FILTERS = ['All', 'Laravel', 'JavaScript'] as const
type Filter = (typeof FILTERS)[number]

export function Bits() {
  useDocumentTitle('Bits')
  const [filter, setFilter] = useState<Filter>('All')
  const list = filter === 'All' ? BITS : BITS.filter((b) => b.category === filter)

  return (
    <section aria-labelledby="bits-title" className="pt-14 pb-4 lg:pt-20">
      <Container>
        <SectionHeading kicker={BITS_COPY.kicker} title={<span id="bits-title">{BITS_COPY.title}</span>} body={BITS_COPY.body} size="lg" />

        <div role="group" aria-label={BITS_COPY.filterLabel} className="mt-10 flex flex-wrap gap-3">
          {FILTERS.map((f) => {
            const count = f === 'All' ? BITS.length : BITS.filter((b) => b.category === f).length
            const active = filter === f
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={active}
                className={cx(
                  'inline-flex min-h-11 items-center gap-2 rounded-[14px] border-2 px-4 font-display text-[16px] font-extrabold transition-colors',
                  active ? 'border-night bg-yellow text-night shadow-[4px_4px_0_var(--color-pink)]' : 'border-line-strong text-paper hover:bg-night-2 hover:text-yellow',
                )}
              >
                {f === 'All' ? BITS_COPY.all : f}
                <span className={cx('rounded-[8px] px-1.5 py-0.5 font-mono text-[12px] font-bold', active ? 'bg-night/15 text-night' : 'bg-night-2 text-muted')}>{count}</span>
              </button>
            )
          })}
        </div>
        <p aria-live="polite" className="mt-4 font-mono text-[13.5px] text-muted">
          {BITS_COPY.showing(list.length, BITS.length)}
        </p>

        <ul className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {list.map((b, i) => (
            <li key={b.id}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Card className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <Badge tone={bitTone(b.category)} icon={<Code className="size-3.5" aria-hidden />}>
                      {b.category}
                    </Badge>
                    <span className="font-mono text-[13px] font-bold text-muted">{b.readTime}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[24px] leading-tight font-extrabold text-yellow">
                    <Link to={`/bits/${b.id}`} className="rounded-[6px] hover:text-cyan">
                      {b.title}
                    </Link>
                  </h3>
                  <p className="mt-2 grow text-[17px] leading-relaxed text-paper">{b.summary}</p>
                  <div className="mt-5 self-start">
                    <Button to={`/bits/${b.id}`} variant="outline" size="sm" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                      {BITS_COPY.readBit}
                    </Button>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
