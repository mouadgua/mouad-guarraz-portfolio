import { cn } from "@/lib/utils"

type LogoMarkProps = {
  className?: string
  outerClassName?: string
  innerClassName?: string
}

/** Concentric circles mark used in the navbar and the CTA section. */
export function LogoMark({ className, outerClassName, innerClassName }: LogoMarkProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full border-2 border-foreground/60",
        outerClassName ?? "w-7 h-7",
        className
      )}
    >
      <div className={cn("rounded-full border border-foreground/60", innerClassName ?? "w-3 h-3")} />
    </div>
  )
}
