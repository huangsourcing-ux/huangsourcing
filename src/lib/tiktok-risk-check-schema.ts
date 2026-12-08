import { z } from 'zod'

export const riskScenarioLabels = {
  supplier_before_deposit: 'Check my supplier before deposit',
  goods_before_balance: 'Check my goods before balance payment',
  fba_labels_before_shipment: 'Check my FBA labels before shipment',
} as const

export const tiktokRiskCheckInquirySchema = z.object({
  riskScenario: z.enum([
    'supplier_before_deposit',
    'goods_before_balance',
    'fba_labels_before_shipment',
  ]),
  supplier: z.string().trim().min(2, 'Please add the supplier name or link.').max(500),
  product: z.string().trim().min(2, 'Please add the product or item.').max(500),
  paymentStatus: z.string().trim().min(2, 'Please select the payment status.').max(120),
  shipmentStage: z.string().trim().min(2, 'Please select the shipment stage.').max(120),
  message: z.string().trim().max(2000, 'Please keep the message under 2000 characters.').optional(),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email so Agent Huang can reply.')
    .email('Please enter a valid email address.')
    .max(254, 'Please keep the email address under 254 characters.'),
  // Spam guards: a hidden field people never fill in, and how long the form was open.
  honeypot: z.string().max(200).optional(),
  elapsedMs: z.number().int().nonnegative(),
})

export type TikTokRiskCheckInput = z.infer<typeof tiktokRiskCheckInquirySchema>
export type TikTokRiskCheckFieldErrors = Partial<Record<keyof TikTokRiskCheckInput, string>>

export function getTikTokRiskCheckFieldErrors(
  error: z.ZodError<TikTokRiskCheckInput>,
) {
  const fieldErrors: TikTokRiskCheckFieldErrors = {}

  for (const issue of error.issues) {
    const key = issue.path[0]
    if (
      (key === 'riskScenario' ||
        key === 'supplier' ||
        key === 'product' ||
        key === 'paymentStatus' ||
        key === 'shipmentStage' ||
        key === 'message' ||
        key === 'email') &&
      // Keep the first problem for each field, e.g. "enter your email" before "invalid email".
      !fieldErrors[key]
    ) {
      fieldErrors[key] = issue.message
    }
  }

  return fieldErrors
}

export function getTikTokRiskCheckRows(
  data: TikTokRiskCheckInput,
): Array<[label: string, value: string]> {
  return [
    ['Email', data.email],
    ['Check type', riskScenarioLabels[data.riskScenario]],
    ['Supplier / factory', data.supplier],
    ['Product / item', data.product],
    ['Payment status', data.paymentStatus],
    ['Shipment stage', data.shipmentStage],
  ]
}

export function formatTikTokRiskCheckText(data: TikTokRiskCheckInput) {
  const rows = getTikTokRiskCheckRows(data)
  const labelWidth = Math.max(...rows.map(([label]) => label.length)) + 2

  return [
    'Free China sourcing risk check',
    '',
    ...rows.map(([label, value]) => `${`${label}:`.padEnd(labelWidth)}${value}`),
    '',
    'Situation:',
    data.message?.trim() || '—',
  ].join('\n')
}
