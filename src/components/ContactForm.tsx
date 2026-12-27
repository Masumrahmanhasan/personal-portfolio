import { Check, Copy, Mail, PartyPopper, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { CONTACT, SITE } from '../content'
import { cx } from '../lib/cx'
import { EMAIL_RE } from '../shared/validation'
import { Button } from './Button'
import { TextArea, TextField } from './Field'
import { useToast } from './Toast'

/*
  Contact form. It validates the fields, then opens the visitor's email app
  with the message pre-filled and addressed to Md Akash. No backend needed.
*/
export function ContactForm({ className }: { className?: string }) {
  const push = useToast()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (name.trim().length < 2) next.name = CONTACT.errorName
    if (!EMAIL_RE.test(email.trim())) next.email = CONTACT.errorEmail
    if (message.trim().length < 10) next.message = CONTACT.errorMessage
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(next.name ? 'contact-name' : next.email ? 'contact-email' : 'contact-message')?.focus()
      return
    }
    const subject = `Senior backend role enquiry from ${name.trim()}${company.trim() ? ` at ${company.trim()}` : ''}`
    const body = `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}${company.trim() ? `\n${company.trim()}` : ''}`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email)
      push(CONTACT.copied)
    } catch {
      /* clipboard blocked: the email button beside this one still works */
    }
  }

  if (sent) {
    return (
      <div role="status" className={cx('flex flex-col items-start gap-3', className)}>
        <PartyPopper className="size-8 text-yellow" aria-hidden />
        <p className="font-display text-[28px] leading-tight font-extrabold text-yellow">{CONTACT.successTitle}</p>
        <p className="max-w-[440px] font-hand text-[22px] leading-snug text-cyan">{CONTACT.successBody}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button href={`mailto:${SITE.email}`} icon={<Mail className="size-5" aria-hidden />}>
            {SITE.email}
          </Button>
          <Button variant="outline" icon={<Copy className="size-4.5" aria-hidden />} onClick={copyEmail}>
            {CONTACT.copyEmail}
          </Button>
          <Button variant="ghost" onClick={() => setSent(false)}>
            {CONTACT.again}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} className={cx('flex flex-col gap-5', className)}>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="contact-name" label={CONTACT.nameLabel} autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
        <TextField id="contact-email" label={CONTACT.yourEmailLabel} type="email" inputMode="email" autoComplete="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
      </div>
      <TextField id="contact-company" label={CONTACT.companyLabel} autoComplete="organization" maxLength={120} value={company} onChange={(e) => setCompany(e.target.value)} />
      <TextArea id="contact-message" label={CONTACT.messageLabel} hint={CONTACT.messageHint} maxLength={4000} value={message} onChange={(e) => setMessage(e.target.value)} error={errors.message} />
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" icon={<Send className="size-5" aria-hidden />}>
          {CONTACT.submit}
        </Button>
        <Button variant="ghost" onClick={copyEmail} icon={<Check className="size-4.5" aria-hidden />}>
          {CONTACT.copyEmail}
        </Button>
      </div>
      <p className="font-hand text-[18px] text-muted">This opens your email app with the message ready to send.</p>
    </form>
  )
}
