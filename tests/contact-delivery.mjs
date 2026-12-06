import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import ts from 'typescript'

const source = await readFile(
  new URL('../src/lib/contact-delivery.ts', import.meta.url),
  'utf8',
)
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText
const { contactDeliveryConfigured, sendContactEmail } = await import(
  `data:text/javascript,${encodeURIComponent(compiled)}`
)

const input = {
  name: 'Test Sender',
  email: 'sender@example.com',
  subject: 'Portfolio question',
  message: 'This is a mock message for the provider test.',
  website: '',
}
const keys = [
  'RESEND_API_KEY',
  'CONTACT_FROM_EMAIL',
  'CONTACT_TO_EMAIL',
  'CONTACT_RATE_LIMIT_SALT',
]

function setup(t) {
  const original = Object.fromEntries(
    keys.map((key) => [key, process.env[key]]),
  )
  const originalFetch = globalThis.fetch
  t.after(() => {
    for (const key of keys) {
      if (original[key] === undefined) delete process.env[key]
      else process.env[key] = original[key]
    }
    globalThis.fetch = originalFetch
  })
}

function configure() {
  process.env.RESEND_API_KEY = 'test-only-key'
  process.env.CONTACT_FROM_EMAIL = 'portfolio@example.com'
  process.env.CONTACT_TO_EMAIL = 'owner@example.com'
  process.env.CONTACT_RATE_LIMIT_SALT = 'test-only-salt'
}

test('delivery stays disabled without valid server configuration', async (t) => {
  setup(t)
  for (const key of keys) delete process.env[key]
  let called = false
  globalThis.fetch = async () => {
    called = true
    return Response.json({ id: 'unexpected' })
  }
  assert.equal(contactDeliveryConfigured(), false)
  assert.equal(await sendContactEmail(input), false)
  assert.equal(called, false)
})

test('delivery builds a plain-text, private-recipient request with stable idempotency', async (t) => {
  setup(t)
  configure()
  const requests = []
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options })
    return Response.json({ id: 'mock-email-id' })
  }
  assert.equal(contactDeliveryConfigured(), true)
  assert.equal(await sendContactEmail(input), true)
  assert.equal(await sendContactEmail(input), true)
  assert.equal(requests.length, 2)
  assert.equal(requests[0].url, 'https://api.resend.com/emails')
  assert.equal(requests[0].options.method, 'POST')
  assert.equal(
    requests[0].options.headers.Authorization,
    'Bearer test-only-key',
  )
  assert.equal(
    requests[0].options.headers['Idempotency-Key'],
    requests[1].options.headers['Idempotency-Key'],
  )
  const body = JSON.parse(requests[0].options.body)
  assert.equal(body.from, 'portfolio@example.com')
  assert.deepEqual(body.to, ['owner@example.com'])
  assert.equal(body.reply_to, input.email)
  assert.equal(body.subject, 'Portfolio contact: Portfolio question')
  assert.ok(body.text.includes(input.message))
  assert.equal('html' in body, false)
})

test('delivery treats provider rejection, malformed success, and network errors as failure', async (t) => {
  setup(t)
  configure()
  globalThis.fetch = async () =>
    Response.json({ error: 'mock rejection' }, { status: 429 })
  assert.equal(await sendContactEmail(input), false)
  globalThis.fetch = async () => Response.json({ accepted: true })
  assert.equal(await sendContactEmail(input), false)
  globalThis.fetch = async () => {
    throw new Error('mock network failure')
  }
  assert.equal(await sendContactEmail(input), false)
})
