import { resolveTechIcon } from "@/lib/tech-icons"
import { cn } from "@/lib/utils"

type TechBadgeProps = {
  label: string
  className?: string
}

export function TechBadge({ label, className }: TechBadgeProps) {
  const icon = resolveTechIcon(label)

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-card/70 px-2.5 py-1.5 text-sm text-muted-foreground backdrop-blur-[2px]",
        className
      )}
    >
      {icon ? (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-3.5 shrink-0 opacity-90"
          fill={icon.color}
        >
          <path d={icon.path} />
        </svg>
      ) : null}
      <span>{label}</span>
    </span>
  )
}
