import type { ButtonHTMLAttributes } from "react"
import { clsx } from "./clsx"

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean
}

export const IconButton = ({ active, className, ...props }: IconButtonProps) => (
  <button
    className={clsx(
      "flex h-9 w-9 items-center justify-center rounded-lg border border-transparent bg-(--fx-surface-alt) text-(--fx-text) transition hover:border-(--fx-border)",
      active && "border-(--fx-accent) text-(--fx-accent)",
      className
    )}
    {...props}
  />
)
