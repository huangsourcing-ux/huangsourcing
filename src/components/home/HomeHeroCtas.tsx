import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'

type CtaLink = {
  href: string
  label: string
}

type HomeHeroCtasProps = {
  primary: CtaLink
  secondary: CtaLink
}

export function HomeHeroCtas({ primary, secondary }: HomeHeroCtasProps) {
  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      <Button
        asChild
        className="h-auto min-h-12 w-full min-w-0 whitespace-normal rounded-md bg-[var(--hs-accent)] px-4 py-3 text-center text-sm font-extrabold leading-5 text-white shadow-[var(--hs-shadow-md)] transition-all hover:bg-[var(--hs-accent-strong)] hover:shadow-[var(--hs-shadow-lg)] active:scale-[0.98] sm:w-auto sm:px-8 sm:text-base"
        size="lg"
      >
        <Link className="inline-flex items-center justify-center gap-2" href={primary.href}>
          {primary.label}
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      </Button>
      <Button
        asChild
        className="h-auto min-h-12 w-full min-w-0 whitespace-normal rounded-md border border-[var(--hs-border)] bg-white/80 px-4 py-3 text-center text-sm font-extrabold leading-5 text-[var(--hs-text)] shadow-[var(--hs-shadow-sm)] backdrop-blur transition-all hover:border-[var(--hs-border-strong)] hover:bg-white hover:text-[var(--hs-navy)] hover:shadow-[var(--hs-shadow-md)] active:scale-[0.98] sm:w-auto sm:px-8 sm:text-base"
        size="lg"
        variant="outline"
      >
        <Link className="inline-flex items-center justify-center gap-2" href={secondary.href}>
          {secondary.label}
        </Link>
      </Button>
    </div>
  )
}
