'use client'

import type { ReactNode } from 'react'
import { Mail } from 'lucide-react'

import { Button, type ButtonProps } from '@/components/ui/button'
import { trackEmailClick } from '@/lib/analytics'
import { businessEmail, businessEmailHref } from '@/lib/site-links'
import { cn } from '@/lib/utils'

type ContactAgentButtonProps = {
  analyticsLabel?: string
  analyticsLocation?: string
  children: ReactNode
  className?: string
  /** A mailto: link, usually from buildEmailHref(). Defaults to Agent Huang's address. */
  href?: string
  size?: ButtonProps['size']
  variant?: ButtonProps['variant']
}

function ContactAgentButton({
  analyticsLabel,
  analyticsLocation = 'contact_agent_button',
  children,
  className,
  href = businessEmailHref,
  size,
  variant,
}: ContactAgentButtonProps) {
  return (
    <Button asChild className={cn(className)} size={size} variant={variant}>
      <a
        href={href}
        onClick={() =>
          trackEmailClick({
            ctaLabel: analyticsLabel ?? String(children),
            ctaLocation: analyticsLocation,
            email: businessEmail,
          })
        }
      >
        <Mail className="size-4 shrink-0" aria-hidden />
        {children}
      </a>
    </Button>
  )
}

export { ContactAgentButton }
