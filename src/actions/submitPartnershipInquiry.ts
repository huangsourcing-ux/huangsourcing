'use server'

import { isNextBuildPhase } from '@/lib/isNextBuildPhase'
import { sendPartnershipInquiryEmails } from '@/lib/mailer'
import {
  formatPartnershipInquiryText,
  minimumHumanFillTimeMs,
  partnershipInquiryContextSchema,
  partnershipInquirySchema,
  type PartnershipInquiryContext,
  type PartnershipInquiryFieldName,
  type PartnershipInquiryInput,
} from '@/lib/partnership-inquiry'
import { businessEmail } from '@/lib/site-links'

export type SubmitPartnershipInquiryResult =
  | { ok: true }
  | {
      ok: false
      message: string
      fieldErrors?: Partial<Record<PartnershipInquiryFieldName, string>>
    }

const fieldNames: ReadonlySet<string> = new Set<PartnershipInquiryFieldName>([
  'name',
  'email',
  'company',
  'website',
  'product',
  'helpAreas',
  'engagement',
  'orderSize',
  'message',
])

function isFieldName(value: unknown): value is PartnershipInquiryFieldName {
  return typeof value === 'string' && fieldNames.has(value)
}

function describeError(reason: unknown) {
  return reason instanceof Error ? reason.message : 'unknown error'
}

/**
 * Stores the inquiry in the existing `consultation-inquiries` collection so no
 * database migration is needed. Payload is loaded lazily so pages that render
 * the form never evaluate the database config.
 */
async function storeInquiry(data: PartnershipInquiryInput, context: PartnershipInquiryContext) {
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  const payload = await getPayload({ config })

  await payload.create({
    collection: 'consultation-inquiries',
    data: {
      sourcing: `${data.company} — ${data.product}`.slice(0, 4000),
      headache: formatPartnershipInquiryText(data, context).slice(0, 4000),
      source: 'partnership-inquiry',
    },
    depth: 0,
  })
}

export async function submitPartnershipInquiry(
  values: unknown,
  rawContext: unknown,
): Promise<SubmitPartnershipInquiryResult> {
  if (isNextBuildPhase()) {
    return { ok: false, message: 'Unavailable during build.' }
  }

  const parsed = partnershipInquirySchema.safeParse(values)
  if (!parsed.success) {
    const fieldErrors: Partial<Record<PartnershipInquiryFieldName, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (isFieldName(key) && !fieldErrors[key]) {
        fieldErrors[key] = issue.message
      }
    }
    return { ok: false, message: 'Check the highlighted fields and try again.', fieldErrors }
  }

  const contextResult = partnershipInquiryContextSchema.safeParse(rawContext)
  if (!contextResult.success) {
    return { ok: false, message: 'Please reload the page and try again.' }
  }

  const data = parsed.data
  const context = contextResult.data

  // Quietly accept likely bot submissions without storing or emailing them.
  if (data.honeypot.trim() || context.elapsedMs < minimumHumanFillTimeMs) {
    return { ok: true }
  }

  const [stored, emailed] = await Promise.allSettled([
    storeInquiry(data, context),
    sendPartnershipInquiryEmails(data, context),
  ])

  if (stored.status === 'rejected') {
    console.error('[partnership-inquiry] could not store inquiry:', describeError(stored.reason))
  }
  if (emailed.status === 'rejected') {
    console.error('[partnership-inquiry] could not send notification:', describeError(emailed.reason))
  }

  if (stored.status === 'rejected' && emailed.status === 'rejected') {
    return {
      ok: false,
      message: `We could not send your inquiry just now. Please email ${businessEmail} or message us on WhatsApp.`,
    }
  }

  return { ok: true }
}
