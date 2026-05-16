import type { ButtonHTMLAttributes } from "react"
import { clsx } from "./clsx"

type ButtonVariant = "primary" | "ghost" | "soft"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  fullWidth?: boolean
}

export const Button = ({
  variant = "primary",
  fullWidth,
  className,
  ...props
}: ButtonProps) => {
  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-(--fx-accent) text-white shadow-(--fx-shadow) hover:opacity-90",
    ghost:
      "border border-(--fx-border) text-(--fx-text) hover:bg-(--fx-surface-alt)",
    soft:
      "bg-(--fx-accent-soft) text-(--fx-text) hover:opacity-90"
  }

  return (
    <button
      className={clsx(
        "rounded-xl px-4 py-2 text-sm font-semibold transition",
        variants[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    />
  )
}
