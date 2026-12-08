import { en } from '@/content/en'
import {
  chinaSourcingInspectionPricingHref,
  chinaSourcingPartnerHref,
  chinaSourcingServicesHref,
  resourceGuideHref,
} from '@/lib/site-links'

export type SiteActivePage =
  | 'home'
  | 'partnership'
  | 'service'
  | 'pricing'
  | 'about'
  | 'resources'
  | 'contact'

export type SiteNavLink = {
  href: string
  label: string
  page: SiteActivePage
}

export const siteNavLinks: SiteNavLink[] = [
  { href: chinaSourcingPartnerHref, label: en.Nav.partnership, page: 'partnership' },
  { href: chinaSourcingServicesHref, label: en.Nav.services, page: 'service' },
  { href: chinaSourcingInspectionPricingHref, label: en.Nav.pricing, page: 'pricing' },
  { href: '/about', label: en.Nav.about, page: 'about' },
  { href: resourceGuideHref, label: en.Nav.resources, page: 'resources' },
]
