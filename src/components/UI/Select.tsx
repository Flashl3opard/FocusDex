import type { SelectHTMLAttributes } from "react"
import { clsx } from "./clsx"

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>

export const Select = ({ className, ...props }: SelectProps) => (
  <select
    className={clsx(
      "h-11 w-full rounded-xl border border-(--fx-border) bg-(--fx-surface-alt) px-3 text-sm text-(--fx-text) outline-none transition focus:border-(--fx-accent)",
      className
    )}
    {...props}
  />
)
