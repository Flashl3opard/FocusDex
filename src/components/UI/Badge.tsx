import { clsx } from "./clsx"

type BadgeProps = {
  label: string
  tone?: "accent" | "muted"
}

export const Badge = ({ label, tone = "muted" }: BadgeProps) => (
  <span
    className={clsx(
      "rounded-full px-2.5 py-1 text-xs font-semibold",
      tone === "accent"
        ? "bg-(--fx-accent) text-white"
        : "bg-(--fx-surface-alt) text-(--fx-text-soft)"
    )}
  >
    {label}
  </span>
)
