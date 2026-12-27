import { ArrowUp } from 'lucide-react'
import { useLocation } from 'react-router'

import { FOOTER } from '../content'
import { Container } from './Container'
import { Wave } from './Jungle'
import { Logo } from './Logo'

export function Footer() {
  const { pathname } = useLocation()
  const resolveHref = (href: string) => (href.startsWith('#') && pathname !== '/' ? `/${href}` : href)
  return (
    <footer className="relative mt-24 overflow-hidden">
      <Wave className="h-[54px]" color="var(--color-night-2)" />
      <div className="bg-night-2 pt-10 pb-10">
        <Container>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-4 max-w-[420px] font-hand text-[20px] leading-snug text-cyan">{FOOTER.blurb}</p>
            </div>
            {FOOTER.groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2 className="font-mono text-[14px] font-bold text-yellow italic">{g.title}</h2>
                <ul className="mt-3 flex flex-col">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={resolveHref(l.href)}
                        {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                        className="inline-flex min-h-10 items-center rounded-[8px] text-[17px] break-all text-paper hover:text-yellow"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <p className="text-[14.5px] text-muted">{FOOTER.legal}</p>
            <a href="#top" className="inline-flex min-h-10 items-center gap-2 rounded-[10px] px-2 font-mono text-[14px] font-bold text-yellow hover:bg-night-3">
              <ArrowUp className="size-4" aria-hidden />
              {FOOTER.top}
            </a>
          </div>
        </Container>
      </div>
    </footer>
  )
}
