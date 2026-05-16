import type { InputHTMLAttributes } from "react"
import { clsx } from "./clsx"

type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = ({ className, ...props }: InputProps) => (
  <input
    className={clsx(
      "h-11 w-full rounded-xl border border-(--fx-border) bg-(--fx-surface-alt) px-3 text-sm text-(--fx-text) outline-none transition focus:border-(--fx-accent)",
      className
    )}
    {...props}
  />
)
