import { Link, useLocation } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

/* The wordmark: chunky yellow letters with a night line inside, set in type so it scales and reads. */
export function Logo({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const { pathname } = useLocation()
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      onClick={() => {
        if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      className={cx('group inline-flex min-h-12 items-center rounded-[12px] px-1', className)}
    >
      <span aria-hidden className={cx('logo-type block -rotate-2 leading-none transition-transform duration-200 group-hover:rotate-1', size === 'lg' ? 'text-[56px]' : 'text-[30px] md:text-[40px]')}>
        {SITE.name}
      </span>
    </Link>
  )
}
