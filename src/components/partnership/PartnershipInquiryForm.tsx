'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CircleCheck, Mail } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { useEffect, useId, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { submitPartnershipInquiry } from '@/actions/submitPartnershipInquiry'
import { TrackedEmailLink } from '@/components/analytics/TrackedEmailLink'
import { WhatsAppIcon } from '@/components/site/SocialLinks'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  trackPartnershipInquirySubmit,
  trackWhatsAppClick,
} from '@/lib/analytics'
import {
  partnershipEngagementOptions,
  partnershipHelpAreas,
  partnershipInquiryDefaultValues,
  partnershipInquirySchema,
  partnershipOrderSizes,
  type PartnershipInquiryFieldName,
  type PartnershipInquiryFormValues,
  type PartnershipInquiryInput,
} from '@/lib/partnership-inquiry'
import {
  buildWhatsAppHref,
  businessEmail,
  privacyConfidentialityHref,
} from '@/lib/site-links'
import { cn } from '@/lib/utils'

type PartnershipInquiryFormProps = {
  className?: string
  /** Where the form sits, for analytics, e.g. "contact_page". */
  formLocation: string
}

const followUpWhatsAppHref = buildWhatsAppHref(
  'Hi Agent Huang, I just sent a partnership inquiry through your website.',
)

const controlClassName =
  'mt-2 h-12 border-[var(--hs-border-strong)] bg-white text-base focus-visible:ring-[var(--hs-accent)] sm:h-11 sm:text-sm'

const selectClassName =
  'mt-2 flex h-12 w-full rounded-md border border-[var(--hs-border-strong)] bg-white px-3 py-2 text-base font-semibold text-[var(--hs-text)] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hs-accent)] focus-visible:ring-offset-2 sm:h-11 sm:text-sm'

function FieldShell({
  children,
  error,
  errorId,
  htmlFor,
  label,
  optional = false,
}: {
  children: ReactNode
  error?: string
  errorId: string
  htmlFor: string
  label: string
  optional?: boolean
}) {
  return (
    <div className="min-w-0">
      <Label className="text-sm font-extrabold text-[var(--hs-text)]" htmlFor={htmlFor}>
        {label}
        {optional ? (
          <>
            {' '}
            <span className="ml-1 text-xs font-semibold text-[var(--hs-muted-soft)]">Optional</span>
          </>
        ) : null}
      </Label>
      {children}
      {error ? (
        <p className="mt-2 text-xs font-semibold leading-5 text-red-700" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function PartnershipInquiryForm({ className, formLocation }: PartnershipInquiryFormProps) {
  const baseId = useId()
  const fieldId = (name: string) => `${baseId}-${name}`
  const errorId = (name: string) => `${baseId}-${name}-error`

  const startedAtRef = useRef(0)
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null)
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    setError,
  } = useForm<PartnershipInquiryFormValues, unknown, PartnershipInquiryInput>({
    defaultValues: partnershipInquiryDefaultValues,
    resolver: zodResolver(partnershipInquirySchema),
  })

  useEffect(() => {
    startedAtRef.current = Date.now()
  }, [])

  useEffect(() => {
    if (submittedEmail) successHeadingRef.current?.focus()
  }, [submittedEmail])

  const describedBy = (name: PartnershipInquiryFieldName) =>
    errors[name] ? errorId(name) : undefined

  const onSubmit = async (values: PartnershipInquiryInput) => {
    setServerMessage(null)

    const context = {
      sourcePagePath: window.location.pathname,
      formLocation,
      elapsedMs: Math.max(0, Math.round(Date.now() - startedAtRef.current)),
    }

    try {
      const result = await submitPartnershipInquiry(values, context)

      if (!result.ok) {
        for (const [name, message] of Object.entries(result.fieldErrors ?? {})) {
          if (message) {
            setError(name as PartnershipInquiryFieldName, { type: 'server', message })
          }
        }
        setServerMessage(result.message)
        return
      }

      trackPartnershipInquirySubmit({
        engagement: values.engagement,
        formLocation,
        helpAreaCount: values.helpAreas.length,
        orderSize: values.orderSize || undefined,
      })
      setSubmittedEmail(values.email)
    } catch {
      setServerMessage(
        'Something went wrong while sending. Please try again, or reach us on WhatsApp or by email.',
      )
    }
  }

  const trackFollowUpWhatsApp = (ctaLocation: string) =>
    trackWhatsAppClick({ ctaLabel: 'Partnership inquiry WhatsApp', ctaLocation })

  if (submittedEmail) {
    return (
      <div
        className={cn(
          'rounded-lg border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6',
          className,
        )}
        role="status"
      >
        <CircleCheck className="size-7 text-emerald-700" aria-hidden />
        <h3
          className="mt-3 text-2xl font-extrabold leading-8 text-[var(--hs-text)] outline-none"
          ref={successHeadingRef}
          tabIndex={-1}
        >
          Thank you. Your inquiry is in.
        </h3>
        <p className="mt-2 text-base leading-7 text-[var(--hs-muted)]">
          Agent Huang will reply to{' '}
          <span className="font-extrabold text-[var(--hs-text)]">{submittedEmail}</span>{' '}
          within one business day, usually with a few questions or a time for a short call.
        </p>
        <p className="mt-4 text-sm font-semibold leading-6 text-[var(--hs-muted)]">
          Want to move faster? Send product photos, a tech pack or supplier details on WhatsApp.
        </p>
        <Button
          asChild
          className="mt-4 h-auto min-h-12 w-full whitespace-normal rounded-md bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white shadow-[var(--hs-shadow-sm)] hover:bg-emerald-800 sm:w-auto"
        >
          <a
            href={followUpWhatsAppHref}
            onClick={() => trackFollowUpWhatsApp(`${formLocation}_success`)}
            rel="noreferrer"
            target="_blank"
          >
            <WhatsAppIcon className="size-4 shrink-0" />
            Message Agent Huang on WhatsApp
          </a>
        </Button>
      </div>
    )
  }

  return (
    <form
      className={cn('grid gap-5', className)}
      noValidate
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell
          error={errors.name?.message}
          errorId={errorId('name')}
          htmlFor={fieldId('name')}
          label="Your name"
        >
          <Input
            aria-describedby={describedBy('name')}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            className={controlClassName}
            id={fieldId('name')}
            maxLength={120}
            {...register('name')}
          />
        </FieldShell>
        <FieldShell
          error={errors.email?.message}
          errorId={errorId('email')}
          htmlFor={fieldId('email')}
          label="Work email"
        >
          <Input
            aria-describedby={describedBy('email')}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            className={controlClassName}
            id={fieldId('email')}
            inputMode="email"
            maxLength={254}
            type="email"
            {...register('email')}
          />
        </FieldShell>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell
          error={errors.company?.message}
          errorId={errorId('company')}
          htmlFor={fieldId('company')}
          label="Studio or brand"
        >
          <Input
            aria-describedby={describedBy('company')}
            aria-invalid={Boolean(errors.company)}
            autoComplete="organization"
            className={controlClassName}
            id={fieldId('company')}
            maxLength={160}
            {...register('company')}
          />
        </FieldShell>
        <FieldShell
          error={errors.website?.message}
          errorId={errorId('website')}
          htmlFor={fieldId('website')}
          label="Website or store"
          optional
        >
          <Input
            aria-describedby={describedBy('website')}
            aria-invalid={Boolean(errors.website)}
            autoComplete="url"
            className={controlClassName}
            id={fieldId('website')}
            inputMode="url"
            maxLength={300}
            placeholder="yourbrand.com"
            {...register('website')}
          />
        </FieldShell>
      </div>

      <FieldShell
        error={errors.product?.message}
        errorId={errorId('product')}
        htmlFor={fieldId('product')}
        label="What are you making?"
      >
        <Input
          aria-describedby={describedBy('product')}
          aria-invalid={Boolean(errors.product)}
          className={controlClassName}
          id={fieldId('product')}
          maxLength={300}
          placeholder="e.g. ceramic tableware, 6 SKUs"
          {...register('product')}
        />
      </FieldShell>

      <fieldset aria-describedby={describedBy('helpAreas')} className="min-w-0">
        <legend className="text-sm font-extrabold text-[var(--hs-text)]">
          Where do you need help?
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {partnershipHelpAreas.map((area) => (
            <label
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md border border-[var(--hs-border-strong)] bg-white px-3 py-2 text-sm font-semibold leading-5 text-[var(--hs-text)] transition-colors hover:border-[var(--hs-accent)] has-[:checked]:border-[var(--hs-accent)] has-[:checked]:bg-[var(--hs-accent-soft)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--hs-accent)] has-[:focus-visible]:ring-offset-2"
              key={area}
            >
              <input
                className="size-4 shrink-0 accent-[var(--hs-accent)]"
                type="checkbox"
                value={area}
                {...register('helpAreas')}
              />
              <span>{area}</span>
            </label>
          ))}
        </div>
        {errors.helpAreas?.message ? (
          <p className="mt-2 text-xs font-semibold leading-5 text-red-700" id={errorId('helpAreas')}>
            {errors.helpAreas.message}
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell
          error={errors.engagement?.message}
          errorId={errorId('engagement')}
          htmlFor={fieldId('engagement')}
          label="How would you like to start?"
        >
          <select
            aria-describedby={describedBy('engagement')}
            aria-invalid={Boolean(errors.engagement)}
            className={selectClassName}
            id={fieldId('engagement')}
            {...register('engagement')}
          >
            {partnershipEngagementOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldShell
          error={errors.orderSize?.message}
          errorId={errorId('orderSize')}
          htmlFor={fieldId('orderSize')}
          label="Typical order size"
          optional
        >
          <select
            aria-describedby={describedBy('orderSize')}
            aria-invalid={Boolean(errors.orderSize)}
            className={selectClassName}
            id={fieldId('orderSize')}
            {...register('orderSize')}
          >
            <option value="">Prefer not to say</option>
            {partnershipOrderSizes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FieldShell>
      </div>

      <FieldShell
        error={errors.message?.message}
        errorId={errorId('message')}
        htmlFor={fieldId('message')}
        label="Anything else we should know?"
        optional
      >
        <Textarea
          aria-describedby={describedBy('message')}
          aria-invalid={Boolean(errors.message)}
          className="mt-2 min-h-28 border-[var(--hs-border-strong)] bg-white text-base focus-visible:ring-[var(--hs-accent)] sm:text-sm"
          id={fieldId('message')}
          maxLength={3000}
          placeholder="Timeline, current suppliers, what is not working today…"
          {...register('message')}
        />
      </FieldShell>

      <div aria-hidden className="hidden">
        <Label htmlFor={fieldId('honeypot')}>Fax number</Label>
        <Input
          autoComplete="off"
          id={fieldId('honeypot')}
          tabIndex={-1}
          {...register('honeypot')}
        />
      </div>

      {serverMessage ? (
        <div
          aria-live="polite"
          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm font-semibold leading-6 text-red-950"
          role="alert"
        >
          <p>{serverMessage}</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-emerald-200 bg-white px-4 text-sm font-extrabold text-emerald-800 hover:bg-emerald-50"
              href={followUpWhatsAppHref}
              onClick={() => trackFollowUpWhatsApp(`${formLocation}_error`)}
              rel="noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              WhatsApp
            </a>
            <TrackedEmailLink
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[var(--hs-border)] bg-white px-4 text-sm font-extrabold text-[var(--hs-text)] hover:bg-[var(--hs-bg-soft)]"
              ctaLocation={`${formLocation}_error`}
              email={businessEmail}
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              {businessEmail}
            </TrackedEmailLink>
          </div>
        </div>
      ) : null}

      <div className="grid gap-3">
        <Button
          className="h-auto min-h-12 w-full whitespace-normal rounded-md bg-[var(--hs-accent)] px-4 py-3 text-base font-extrabold text-white shadow-[var(--hs-shadow-sm)] hover:bg-[var(--hs-accent-strong)] sm:text-sm"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Sending…' : 'Send inquiry'}
        </Button>
        <p className="text-center text-xs font-semibold leading-5 text-[var(--hs-muted)]">
          Agent Huang replies within one business day. Your details are only used to
          answer this inquiry. Read our{' '}
          <Link
            className="font-extrabold text-[var(--hs-accent)] underline underline-offset-4 hover:text-[var(--hs-accent-strong)]"
            href={privacyConfidentialityHref}
          >
            Privacy & Confidentiality
          </Link>{' '}
          policy.
        </p>
      </div>
    </form>
  )
}
