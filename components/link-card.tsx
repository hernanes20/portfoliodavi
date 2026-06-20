import type { ComponentType, SVGProps } from 'react'

interface LinkCardProps {
  href: string
  label: string
  description: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  highlight?: boolean
}

export function LinkCard({
  href,
  label,
  description,
  icon: Icon,
  highlight = false,
}: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center gap-4 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
        highlight
          ? 'border-primary/40 bg-primary/10 hover:border-primary hover:bg-primary/15'
          : 'border-border bg-card hover:border-primary/50 hover:bg-secondary'
      }`}
    >
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors ${
          highlight
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground'
        }`}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-medium text-card-foreground">{label}</span>
        <span className="truncate text-sm text-muted-foreground">
          {description}
        </span>
      </span>
      <span
        className="ml-auto text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden="true"
      >
        &rarr;
      </span>
    </a>
  )
}
