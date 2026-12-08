'use client'

import type { SVGProps } from 'react'

import { publicLinkedInHref } from '@/lib/site-links'
import { cn } from '@/lib/utils'

type BrandIconProps = SVGProps<SVGSVGElement>

function LinkedInIcon({ className, ...props }: BrandIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M19.2 3H4.8A1.8 1.8 0 0 0 3 4.8v14.4A1.8 1.8 0 0 0 4.8 21h14.4a1.8 1.8 0 0 0 1.8-1.8V4.8A1.8 1.8 0 0 0 19.2 3ZM8.36 17.25H5.7V9.4h2.66v7.85ZM7.03 8.32a1.54 1.54 0 1 1 0-3.08 1.54 1.54 0 0 1 0 3.08Zm11.22 8.93h-2.66v-4.1c0-.97-.35-1.64-1.23-1.64-.67 0-1.07.45-1.25.89-.06.16-.08.38-.08.59v4.26h-2.66V9.4h2.66v1.08c.36-.55.99-1.32 2.4-1.32 1.75 0 2.82 1.14 2.82 3.6v4.49Z" />
    </svg>
  )
}

const socialLinks = [
  {
    href: publicLinkedInHref,
    Icon: LinkedInIcon,
    label: 'LinkedIn',
    supportingLabel: 'Huang Sourcing',
  },
] as const

type SocialLinksProps = {
  className?: string
  linkClassName?: string
  showSupportingLabel?: boolean
}

function SocialLinks({ className, linkClassName, showSupportingLabel = false }: SocialLinksProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {socialLinks.map(({ href, Icon, label, supportingLabel }) => (
        <a
          aria-label={`${label}: ${supportingLabel}`}
          className={cn(
            'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[var(--hs-border)] bg-white px-3 text-sm font-extrabold text-[var(--hs-text)] shadow-[var(--hs-shadow-sm)] transition-colors hover:border-[var(--hs-accent)] hover:text-[var(--hs-accent)]',
            linkClassName,
          )}
          href={href}
          key={label}
          rel="noreferrer"
          target="_blank"
        >
          <Icon className="size-4 shrink-0" />
          <span>{label}</span>
          {showSupportingLabel ? (
            <span className="text-xs font-semibold text-[var(--hs-muted-soft)]">{supportingLabel}</span>
          ) : null}
        </a>
      ))}
    </div>
  )
}

export { LinkedInIcon, SocialLinks }
