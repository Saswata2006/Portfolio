'use client'

import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, LoaderCircle } from 'lucide-react'
import { contactLimits, contactSchema } from '@/lib/contact-schema'

type Field = 'name' | 'email' | 'subject' | 'message'
type FormErrors = Partial<Record<Field, string>>

const fields: readonly {
  name: Field
  label: string
  autocomplete?: string
  max: number
}[] = [
  {
    name: 'name',
    label: 'Full name',
    autocomplete: 'name',
    max: contactLimits.name,
  },
  {
    name: 'email',
    label: 'Email address',
    autocomplete: 'email',
    max: contactLimits.email,
  },
  { name: 'subject', label: 'Subject', max: contactLimits.subject },
]

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const submitting = useRef(false)
  const [pending, setPending] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [feedback, setFeedback] = useState<{
    kind: 'success' | 'error'
    message: string
  } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    const form = formRef.current
    if (!form) return
    const data = new FormData(form)
    const result = contactSchema.safeParse(Object.fromEntries(data.entries()))
    if (!result.success) {
      const next: FormErrors = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0] as Field
        if (key in { name: 1, email: 1, subject: 1, message: 1 } && !next[key])
          next[key] = issue.message
      }
      setErrors(next)
      setFeedback({
        kind: 'error',
        message: 'Please correct the highlighted fields.',
      })
      requestAnimationFrame(() =>
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      )
      return
    }

    submitting.current = true
    setPending(true)
    setErrors({})
    setFeedback(null)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      })
      const payload: unknown = await response.json()
      const message =
        typeof payload === 'object' &&
        payload !== null &&
        'message' in payload &&
        typeof payload.message === 'string'
          ? payload.message
          : 'The message could not be sent. Please try again later.'
      if (!response.ok) throw new Error(message)
      setFeedback({ kind: 'success', message })
      form.reset()
    } catch (error) {
      setFeedback({
        kind: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'The message could not be sent. Please try again later.',
      })
    } finally {
      submitting.current = false
      setPending(false)
    }
  }

  const inputClass =
    'border-border bg-background text-foreground placeholder:text-muted-foreground/65 focus-visible:ring-ring w-full rounded-2xl border px-4 py-3.5 outline-none transition-shadow focus-visible:ring-2 aria-invalid:border-red-500'

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={(event) => {
        const field = (event.target as HTMLInputElement).name as Field
        if (
          field === 'name' ||
          field === 'email' ||
          field === 'subject' ||
          field === 'message'
        ) {
          setErrors((current) => ({ ...current, [field]: undefined }))
          setFeedback(null)
        }
      }}
      noValidate
      className="space-y-6"
      aria-label="Contact form"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map(({ name, label, autocomplete, max }) => (
          <div key={name} className={name === 'subject' ? 'sm:col-span-2' : ''}>
            <label
              htmlFor={`contact-${name}`}
              className="mb-2 block text-sm font-medium"
            >
              {label}
            </label>
            <input
              id={`contact-${name}`}
              name={name}
              type={name === 'email' ? 'email' : 'text'}
              autoComplete={autocomplete}
              maxLength={max}
              required
              aria-invalid={Boolean(errors[name])}
              aria-describedby={
                errors[name] ? `contact-${name}-error` : undefined
              }
              className={inputClass}
            />
            {errors[name] && (
              <p
                id={`contact-${name}-error`}
                className="mt-2 text-sm text-red-600 dark:text-red-300"
              >
                {errors[name]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-medium"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={7}
          maxLength={contactLimits.message}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? 'contact-message-error' : 'contact-message-hint'
          }
          className={`${inputClass} min-h-44 resize-y`}
        />
        <p
          id="contact-message-hint"
          className="text-muted-foreground mt-2 text-xs"
        >
          20–4,000 characters.
        </p>
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-2 text-sm text-red-600 dark:text-red-300"
          >
            {errors.message}
          </p>
        )}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div aria-live="polite" role="status" className="min-h-6 text-sm">
        {feedback && (
          <p
            className={
              feedback.kind === 'error'
                ? 'text-red-600 dark:text-red-300'
                : 'text-accent'
            }
          >
            {feedback.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-ring inline-flex min-h-12 items-center gap-3 rounded-full px-7 py-3 font-medium transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 active:translate-y-0 disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {pending ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="size-5" aria-hidden="true" />
        )}
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
