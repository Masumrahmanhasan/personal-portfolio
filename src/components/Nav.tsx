import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'

import { MENU, NAV, SITE } from '../content'
import { cx } from '../lib/cx'
import { useFocusTrap } from '../lib/useFocusTrap'
import { Button } from './Button'
import { Logo } from './Logo'

/* Home sections are plain #hash links. On other pages they go back to the home page first. */
const resolveHref = (href: string, pathname: string) => (href.startsWith('#') && pathname !== '/' ? `/${href}` : href)

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line/60 bg-night/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-3 sm:px-8 lg:px-12 xl:px-[120px]">
        <Logo />
        <nav aria-label={MENU.label} className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {NAV.map((item) => {
              const current = item.href === '/bits' && pathname.startsWith('/bits')
              return (
                <li key={item.href}>
                  <a
                    href={resolveHref(item.href, pathname)}
                    aria-current={current ? 'page' : undefined}
                    className={cx(
                      'inline-flex min-h-11 items-center rounded-[12px] px-3.5 font-mono text-[15px] font-bold italic transition-colors hover:bg-night-2 hover:text-yellow xl:px-4',
                      current ? 'bg-night-2 text-yellow' : 'text-paper',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <Button href={`mailto:${SITE.email}`} size="sm">
            Hire me
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={MENU.open}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex size-12 items-center justify-center rounded-[14px] border-2 border-yellow text-yellow lg:hidden"
        >
          <Menu className="size-6" aria-hidden />
        </button>
      </div>
      <AnimatePresence>{open && <Drawer pathname={pathname} onClose={() => setOpen(false)} />}</AnimatePresence>
    </header>
  )
}

function Drawer({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, true, onClose)
  return (
    <div className="fixed inset-0 z-[70] lg:hidden">
      <motion.div className="absolute inset-0 bg-night-deep/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden />
      <motion.div
        ref={ref}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={MENU.label}
        tabIndex={-1}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 flex w-[min(100%,420px)] flex-col overflow-y-auto bg-night px-6 pt-6 pb-10 shadow-lift focus:outline-none"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" onClick={onClose} aria-label={MENU.close} className="inline-flex size-12 items-center justify-center rounded-[14px] border-2 border-yellow text-yellow">
            <X className="size-6" aria-hidden />
          </button>
        </div>
        <ul className="mt-10 flex flex-col gap-2">
          {NAV.map((item, i) => (
            <motion.li key={item.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i + 0.1 }}>
              <a href={resolveHref(item.href, pathname)} onClick={onClose} className={cx('flex min-h-16 items-center rounded-[18px] px-4 py-3 font-display text-[22px] font-extrabold text-yellow hover:bg-night-2')}>
                {item.label}
              </a>
            </motion.li>
          ))}
        </ul>
        <Button href={`mailto:${SITE.email}`} className="mt-8">
          Hire me
        </Button>
      </motion.div>
    </div>
  )
}
