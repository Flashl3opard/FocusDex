import type { ReactNode } from "react"

type SectionHeaderProps = {
  title: string
  subtitle?: string
  action?: ReactNode
}

export const SectionHeader = ({
  title,
  subtitle,
  action
}: SectionHeaderProps) => (
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div>
      <h2 className="text-lg font-semibold text-(--fx-text)">{title}</h2>
      {subtitle ? (
        <p className="text-sm text-(--fx-text-soft)">{subtitle}</p>
      ) : null}
    </div>
    {action ? <div>{action}</div> : null}
  </div>
)
