import { z } from 'zod'

export const partnershipHelpAreas = [
  'Finding & vetting suppliers',
  'Sample development',
  'Purchase orders & production',
  'Quality control & inspections',
  'Stock & reorder tracking',
  'Shipping & FBA prep',
] as const

export const partnershipEngagementOptions = [
  'Start with one project',
  'Prepaid support hours',
  'Monthly partnership',
  'Not sure yet',
] as const

export const partnershipOrderSizes = [
  'Not ordering yet',
  'Under $5,000 per order',
  '$5,000–$20,000 per order',
  '$20,000–$100,000 per order',
  'Over $100,000 per order',
] as const

export type PartnershipHelpArea = (typeof partnershipHelpAreas)[number]
export type PartnershipEngagementOption = (typeof partnershipEngagementOptions)[number]
export type PartnershipOrderSize = (typeof partnershipOrderSizes)[number]

export const partnershipInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Please enter your name.')
    .max(120, 'Please keep your name under 120 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.')
    .max(254, 'Please keep the email address under 254 characters.'),
  company: z
    .string()
    .trim()
    .min(1, 'Please enter your studio or brand name.')
    .max(160, 'Please keep this under 160 characters.'),
  website: z.string().trim().max(300, 'Please keep the link under 300 characters.'),
  product: z
    .string()
    .trim()
    .min(3, 'Tell us briefly what you make.')
    .max(300, 'Please keep this under 300 characters.'),
  helpAreas: z
    .array(z.enum(partnershipHelpAreas))
    .min(1, 'Pick at least one area.'),
  engagement: z.enum(partnershipEngagementOptions, {
    error: 'Please choose an option.',
  }),
  orderSize: z.union([z.enum(partnershipOrderSizes), z.literal('')]),
  message: z.string().trim().max(3000, 'Please keep this under 3,000 characters.'),
  honeypot: z.string().max(200),
})

export type PartnershipInquiryFormValues = z.input<typeof partnershipInquirySchema>
export type PartnershipInquiryInput = z.output<typeof partnershipInquirySchema>

export type PartnershipInquiryFieldName = Exclude<
  keyof PartnershipInquiryFormValues,
  'honeypot'
>

export const partnershipInquiryDefaultValues: PartnershipInquiryFormValues = {
  name: '',
  email: '',
  company: '',
  website: '',
  product: '',
  helpAreas: [],
  engagement: 'Not sure yet',
  orderSize: '',
  message: '',
  honeypot: '',
}

export const partnershipInquiryContextSchema = z.object({
  sourcePagePath: z.string().trim().min(1).max(500),
  formLocation: z.string().trim().min(1).max(80),
  elapsedMs: z.number().int().nonnegative(),
})

export type PartnershipInquiryContext = z.infer<typeof partnershipInquiryContextSchema>

/** Submissions faster than this are almost always bots. */
export const minimumHumanFillTimeMs = 2500

export function getPartnershipInquiryRows(
  data: PartnershipInquiryInput,
  context: PartnershipInquiryContext,
): Array<[label: string, value: string]> {
  return [
    ['Name', data.name],
    ['Email', data.email],
    ['Studio / brand', data.company],
    ['Website', data.website || '—'],
    ['Making', data.product],
    ['Help needed', data.helpAreas.join(', ')],
    ['Preferred way to work', data.engagement],
    ['Typical order size', data.orderSize || '—'],
    ['Page', context.sourcePagePath],
    ['Form', context.formLocation],
  ]
}

export function formatPartnershipInquiryText(
  data: PartnershipInquiryInput,
  context: PartnershipInquiryContext,
) {
  const rows = getPartnershipInquiryRows(data, context)
  const labelWidth = Math.max(...rows.map(([label]) => label.length)) + 2

  return [
    'Partnership inquiry',
    '',
    ...rows.map(([label, value]) => `${`${label}:`.padEnd(labelWidth)}${value}`),
    '',
    'Message:',
    data.message || '—',
  ].join('\n')
}
