import { contactLimits, contactSchema } from '@/lib/contact-schema'
import { checkContactRateLimit } from '@/lib/contact-rate-limit'
import {
  contactDeliveryConfigured,
  sendContactEmail,
} from '@/lib/contact-delivery'

export const runtime = 'nodejs'

const headers = { 'Cache-Control': 'no-store' }

function reply(status: number, message: string) {
  return Response.json({ message }, { status, headers })
}

async function readLimitedBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader()
  if (!reader) return ''
  const chunks: Uint8Array[] = []
  let length = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      length += value.byteLength
      if (length > contactLimits.requestBytes) {
        await reader.cancel()
        return null
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  const body = new Uint8Array(length)
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(body)
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin)
    return reply(403, 'This request is not allowed.')

  if (
    !/^application\/json(?:\s*;|$)/i.test(
      request.headers.get('content-type') ?? '',
    )
  )
    return reply(415, 'Send the form as JSON.')

  const declaredSize = Number(request.headers.get('content-length'))
  if (declaredSize > contactLimits.requestBytes)
    return reply(413, 'The message is too large.')

  let input: unknown
  try {
    const body = await readLimitedBody(request)
    if (body === null) return reply(413, 'The message is too large.')
    input = JSON.parse(body)
  } catch {
    return reply(400, 'The form could not be read.')
  }

  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) return reply(400, 'Please check the form fields.')

  // A filled honeypot receives a neutral response without touching delivery.
  if (parsed.data.website) return reply(200, 'Thanks for reaching out.')

  if (!contactDeliveryConfigured())
    return reply(
      503,
      'Message delivery is not available yet. Please try again later.',
    )

  const limit = await checkContactRateLimit(request)
  if (limit === 'limited')
    return reply(429, 'Too many messages. Please try again later.')
  if (limit === 'unavailable')
    return reply(
      503,
      'Message delivery is not available yet. Please try again later.',
    )

  const sent = await sendContactEmail(parsed.data)
  return sent
    ? reply(200, 'Your message was sent.')
    : reply(502, 'Message delivery failed. Please try again later.')
}
