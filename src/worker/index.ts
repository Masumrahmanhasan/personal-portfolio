import { Hono } from 'hono'

import { validateContact } from '../shared/validation'

// The Worker in front of the static site. Nothing is stored server-side: the
// contact form on the page opens the visitor's email app with a ready message.
// Everything else falls through to the built assets (single-page-app mode).
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

const readJson = async (req: Request): Promise<Record<string, unknown> | null> => {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/contact', async (c) => {
  const body = await readJson(c.req.raw)
  if (!body) return c.json({ error: 'Send a JSON body.' }, 400)
  const errors = validateContact(body)
  if (Object.keys(errors).length) return c.json({ error: 'Check the highlighted fields.', errors }, 422)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
