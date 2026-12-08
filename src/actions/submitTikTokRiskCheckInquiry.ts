'use server'

import { getPayload } from 'payload'

import config from '@payload-config'
import { isNextBuildPhase } from '@/lib/isNextBuildPhase'
import { sendTikTokRiskCheckEmails } from '@/lib/mailer'
import { minimumHumanFillTimeMs } from '@/lib/partnership-inquiry'
import { businessEmail } from '@/lib/site-links'
import {
  getTikTokRiskCheckFieldErrors,
  riskScenarioLabels,
  tiktokRiskCheckInquirySchema,
  type TikTokRiskCheckFieldErrors,
  type TikTokRiskCheckInput,
} from '@/lib/tiktok-risk-check-schema'

export type SubmitTikTokRiskCheckInquiryResult =
  | { ok: true }
  | {
      ok: false
      message: string
      fieldErrors?: TikTokRiskCheckFieldErrors
    }

function describeError(reason: unknown) {
  return reason instanceof Error ? reason.message : 'unknown error'
}

async function storeInquiry(data: TikTokRiskCheckInput) {
  const payload = await getPayload({ config })

  await payload.create({
    collection: 'consultation-inquiries',
    data: {
      sourcing: [
        `Free China sourcing risk check from ${data.email}`,
        `Scenario: ${riskScenarioLabels[data.riskScenario]}`,
        `Supplier / factory: ${data.supplier}`,
        `Product / item: ${data.product}`,
      ].join('\n'),
      headache: [
        `Payment status: ${data.paymentStatus}`,
        `Shipment stage: ${data.shipmentStage}`,
        `Situation: ${data.message?.trim() || 'No extra message provided.'}`,
      ].join('\n'),
      source: 'tiktok-risk-check',
    },
    depth: 0,
  })
}

export async function submitTikTokRiskCheckInquiry(
  input: unknown,
): Promise<SubmitTikTokRiskCheckInquiryResult> {
  if (isNextBuildPhase()) {
    return { ok: false, message: 'Unavailable during build.' }
  }

  const parsed = tiktokRiskCheckInquirySchema.safeParse(input)

  if (!parsed.success) {
    return {
      ok: false,
      message: 'Check the fields below and try again.',
      fieldErrors: getTikTokRiskCheckFieldErrors(parsed.error),
    }
  }

  const data = parsed.data

  // Quietly accept likely bot submissions without storing or emailing them.
  if (data.honeypot?.trim() || data.elapsedMs < minimumHumanFillTimeMs) {
    return { ok: true }
  }

  const [stored, emailed] = await Promise.allSettled([
    storeInquiry(data),
    sendTikTokRiskCheckEmails(data),
  ])

  if (stored.status === 'rejected') {
    console.error('[free-risk-check] could not store request:', describeError(stored.reason))
  }
  if (emailed.status === 'rejected') {
    console.error('[free-risk-check] could not send notification:', describeError(emailed.reason))
  }

  if (stored.status === 'rejected' && emailed.status === 'rejected') {
    return {
      ok: false,
      message: `We could not send your request just now. Please email ${businessEmail} directly.`,
    }
  }

  return { ok: true }
}
