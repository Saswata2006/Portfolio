import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import ts from 'typescript'

const source = await readFile(
  new URL('../src/lib/contact-rate-limit.ts', import.meta.url),
  'utf8',
)
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText
const { checkContactRateLimit, rateLimitConfigured } = await import(
  `data:text/javascript,${encodeURIComponent(compiled)}`
)

const original = {
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
  salt: process.env.CONTACT_RATE_LIMIT_SALT,
  vercel: process.env.VERCEL,
  fetch: globalThis.fetch,
}

function restore() {
  for (const [key, value] of [
    ['UPSTASH_REDIS_REST_URL', original.url],
    ['UPSTASH_REDIS_REST_TOKEN', original.token],
    ['CONTACT_RATE_LIMIT_SALT', original.salt],
    ['VERCEL', original.vercel],
  ]) {
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
  globalThis.fetch = original.fetch
}

test('rate limiter fails closed without shared configuration', async () => {
  delete process.env.UPSTASH_REDIS_REST_URL
  delete process.env.UPSTASH_REDIS_REST_TOKEN
  delete process.env.CONTACT_RATE_LIMIT_SALT
  assert.equal(rateLimitConfigured(), false)
  assert.equal(
    await checkContactRateLimit(new Request('http://localhost/api/contact')),
    'unavailable',
  )
  restore()
})

test('rate limiter checks global and hashed IP budgets', async () => {
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.example.test'
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test-only-token'
  process.env.CONTACT_RATE_LIMIT_SALT = 'test-only-salt'
  process.env.VERCEL = '1'
  const keys = []
  globalThis.fetch = async (_url, options) => {
    const command = JSON.parse(options.body)
    keys.push(command[3])
    return Response.json({ result: 1 })
  }
  const request = new Request('https://portfolio.example/api/contact', {
    headers: { 'x-forwarded-for': '192.0.2.7' },
  })
  assert.equal(await checkContactRateLimit(request), 'allowed')
  assert.equal(keys.length, 2)
  assert.match(keys[0], /^portfolio:contact:ip:[a-f0-9]{64}$/)
  assert.ok(!keys[0].includes('192.0.2.7'))
  assert.equal(keys[1], 'portfolio:contact:global')
  restore()
})

test('rate limiter rejects exhausted budgets and Redis outages', async () => {
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.example.test'
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test-only-token'
  process.env.CONTACT_RATE_LIMIT_SALT = 'test-only-salt'
  globalThis.fetch = async () => Response.json({ result: 0 })
  assert.equal(
    await checkContactRateLimit(new Request('http://localhost/api/contact')),
    'limited',
  )
  globalThis.fetch = async () => {
    throw new Error('mock outage')
  }
  assert.equal(
    await checkContactRateLimit(new Request('http://localhost/api/contact')),
    'unavailable',
  )
  restore()
})
