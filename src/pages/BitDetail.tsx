import { ArrowLeft, ArrowRight, Code } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { BITS, BITS_COPY } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { bitTone } from './Bits'

function CodeBlock({ lines, label }: { lines: string[]; label: string }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border-2 border-yellow bg-night-deep shadow-[8px_8px_0_var(--color-pink)]">
      <div className="flex items-center justify-between gap-3 border-b-2 border-line bg-night-2 px-5 py-3">
        <span className="font-mono text-[13px] font-bold text-muted">{label}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold text-success">
          <span className="round size-2 rounded-full bg-success" aria-hidden />
          Copy-ready
        </span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[14px] leading-[1.75] sm:text-[15px]">
        <code>
          {lines.map((line, j) => (
            <span key={j} className={line.trimStart().startsWith('//') ? 'block text-faint italic' : 'block text-paper'}>
              {line || ' '}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

export function BitDetail() {
  const { id } = useParams()
  const index = BITS.findIndex((b) => b.id === id)
  const bit = index >= 0 ? BITS[index] : undefined
  useDocumentTitle(bit ? bit.title : 'Bit not found')

  if (!bit) {
    return (
      <section aria-labelledby="bit-missing-title" className="pt-20 pb-4">
        <Container narrow>
          <p className="font-mono text-[14px] font-bold text-pink-ink">404</p>
          <h1 id="bit-missing-title" className="mt-2 font-display text-[38px] leading-tight font-extrabold text-yellow sm:text-[48px]">
            {BITS_COPY.notFoundTitle}
          </h1>
          <p className="mt-4 max-w-[520px] text-[18px] leading-relaxed text-paper">{BITS_COPY.notFoundBody}</p>
          <div className="mt-8">
            <Button to="/bits" variant="outline" icon={<ArrowLeft className="size-4" aria-hidden />}>
              {BITS_COPY.notFoundCta}
            </Button>
          </div>
        </Container>
      </section>
    )
  }

  const prev = index > 0 ? BITS[index - 1] : undefined
  const next = index < BITS.length - 1 ? BITS[index + 1] : undefined
  const codeLabel = bit.category === 'Laravel' ? 'PHP · Laravel' : 'JavaScript'

  return (
    <article aria-labelledby="bit-title" className="pt-12 pb-4 lg:pt-16">
      <Container narrow>
        <Link to="/bits" className="inline-flex min-h-10 items-center gap-2 rounded-[8px] font-mono text-[14px] font-bold text-yellow hover:text-cyan">
          <ArrowLeft className="size-4" aria-hidden />
          {BITS_COPY.back}
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge tone={bitTone(bit.category)} icon={<Code className="size-3.5" aria-hidden />}>
            {bit.category}
          </Badge>
          <span className="font-mono text-[13px] font-bold text-muted">{bit.readTime}</span>
        </div>
        <h1 id="bit-title" className="mt-4 font-display text-[38px] leading-[1.05] font-extrabold text-yellow sm:text-[50px]">
          {bit.title}
        </h1>
        <p className="mt-5 text-[21px] leading-relaxed text-cyan">{bit.summary}</p>

        <div className="mt-8 flex flex-col gap-5">
          {bit.body.map((p) => (
            <p key={p} className="text-[19px] leading-[1.75] text-paper">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-8">
          <CodeBlock lines={bit.code} label={codeLabel} />
        </div>

        {bit.sections?.map((s) => (
          <section key={s.title} className="mt-12">
            <h2 className="font-display text-[28px] leading-tight font-extrabold text-balance text-yellow sm:text-[32px]">{s.title}</h2>
            <div className="mt-4 flex flex-col gap-5">
              {s.paragraphs.map((p) => (
                <p key={p} className="text-[18.5px] leading-[1.75] text-paper">
                  {p}
                </p>
              ))}
            </div>
            {s.code && (
              <div className="mt-6">
                <CodeBlock lines={s.code} label={codeLabel} />
              </div>
            )}
          </section>
        ))}

        <p className="mt-10 rounded-[14px] border-l-4 border-pink bg-night-2 px-5 py-4 text-[17.5px] leading-relaxed text-paper">
          <span className="font-bold text-yellow">{BITS_COPY.tip}: </span>
          {bit.takeaway}
        </p>

        <nav aria-label="More bits" className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          {prev ? (
            <Button to={`/bits/${prev.id}`} variant="outline" size="sm" icon={<ArrowLeft className="size-4" aria-hidden />}>
              {BITS_COPY.prev}
            </Button>
          ) : (
            <span />
          )}
          {next ? (
            <Button to={`/bits/${next.id}`} variant="ghost" size="sm" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              {BITS_COPY.next}
            </Button>
          ) : null}
        </nav>
      </Container>
    </article>
  )
}
