import { z } from 'zod'

const singleLine = (value: string) => !/[\r\n\u0000-\u001f\u007f]/.test(value)

export const contactSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, 'Enter your full name.')
    .max(100)
    .refine(singleLine, 'Use one line for your name.'),
  email: z
    .email('Enter a valid email address.')
    .max(254)
    .refine(singleLine, 'Enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Enter a subject.')
    .max(150)
    .refine(singleLine, 'Use one line for your subject.'),
  message: z
    .string()
    .trim()
    .min(20, 'Write at least 20 characters.')
    .max(4000, 'Keep your message under 4,000 characters.'),
  website: z.string().max(200),
})

export type ContactInput = z.infer<typeof contactSchema>

export const contactLimits = {
  name: 100,
  email: 254,
  subject: 150,
  message: 4000,
  requestBytes: 16384,
} as const
