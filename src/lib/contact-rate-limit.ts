import { createHmac } from 'node:crypto'

const script = `
local count = tonumber(redis.call('GET', KEYS[1]) or '0')
if count >= tonumber(ARGV[1]) then return 0 end
count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], tonumber(ARGV[2])) end
return 1
`

export type RateLimitResult = 'allowed' | 'limited' | 'unavailable'

export function rateLimitConfigured() {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN &&
    process.env.CONTACT_RATE_LIMIT_SALT,
  )
}

async function takeToken(
  key: string,
  max: number,
  seconds: number,
): Promise<boolean> {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      'EVAL',
      script,
      '1',
      key,
      String(max),
      String(seconds),
    ]),
    cache: 'no-store',
    signal: AbortSignal.timeout(3000),
  })
  if (!response.ok) throw new Error('Rate limiter unavailable')
  const result: unknown = await response.json()
  if (
    typeof result !== 'object' ||
    result === null ||
    !('result' in result) ||
    (result.result !== 0 && result.result !== 1)
  )
    throw new Error('Invalid rate limiter response')
  return result.result === 1
}

export async function checkContactRateLimit(
  request: Request,
): Promise<RateLimitResult> {
  if (!rateLimitConfigured()) return 'unavailable'
  // Vercel overwrites X-Forwarded-For, preventing client-controlled spoofing.
  const ip = process.env.VERCEL
    ? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    : 'local'
  const digest = createHmac('sha256', process.env.CONTACT_RATE_LIMIT_SALT!)
    .update(ip)
    .digest('hex')
  try {
    if (!(await takeToken(`portfolio:contact:ip:${digest}`, 3, 600)))
      return 'limited'
    // A global budget also limits abuse from rotating IPs and missing headers.
    if (!(await takeToken('portfolio:contact:global', 60, 3600)))
      return 'limited'
    return 'allowed'
  } catch {
    return 'unavailable'
  }
}
