import { createHmac } from 'node:crypto'
import type { ContactInput } from '@/lib/contact-schema'

const address = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function contactDeliveryConfigured() {
  return Boolean(
    process.env.RESEND_API_KEY &&
    address.test(process.env.CONTACT_FROM_EMAIL ?? '') &&
    address.test(process.env.CONTACT_TO_EMAIL ?? '') &&
    process.env.CONTACT_RATE_LIMIT_SALT,
  )
}

export async function sendContactEmail(input: ContactInput): Promise<boolean> {
  if (!contactDeliveryConfigured()) return false

  const content = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Subject: ${input.subject}`,
    '',
    input.message,
  ].join('\n')
  const idempotencyKey = createHmac(
    'sha256',
    process.env.CONTACT_RATE_LIMIT_SALT!,
  )
    .update(
      JSON.stringify([
        process.env.CONTACT_FROM_EMAIL,
        process.env.CONTACT_TO_EMAIL,
        input.name,
        input.email,
        input.subject,
        input.message,
      ]),
    )
    .digest('hex')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `portfolio-contact-${idempotencyKey}`,
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: input.email,
        subject: `Portfolio contact: ${input.subject}`,
        text: content,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return false
    const result: unknown = await response.json()
    return (
      typeof result === 'object' &&
      result !== null &&
      'id' in result &&
      typeof result.id === 'string' &&
      result.id.length > 0
    )
  } catch {
    return false
  }
}
