import type { HTMLAttributes } from "react"
import { clsx } from "./clsx"

type GlassCardProps = HTMLAttributes<HTMLDivElement>

export const GlassCard = ({ className, ...props }: GlassCardProps) => (
  <div
    className={clsx(
      "rounded-2xl border border-(--fx-border) bg-(--fx-surface) p-5 shadow-(--fx-shadow) backdrop-blur-xl",
      className
    )}
    {...props}
  />
)
