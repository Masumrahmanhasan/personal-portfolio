// Shared by the contact form and the Worker so both reject the same input.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export type FieldErrors = Record<string, string>

export function validateContact(input: { name?: unknown; email?: unknown; message?: unknown }): FieldErrors {
  const errors: FieldErrors = {}
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  const message = typeof input.message === 'string' ? input.message.trim() : ''
  if (name.length < 2 || name.length > 80) errors.name = 'Tell me your name (2 to 80 characters).'
  if (!EMAIL_RE.test(email)) errors.email = 'Enter an email address like name@example.com.'
  if (message.length < 10 || message.length > 4000) errors.message = 'Write a short message, at least 10 characters.'
  return errors
}
