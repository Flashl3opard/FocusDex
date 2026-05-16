type ProgressProps = {
  value: number
}

export const Progress = ({ value }: ProgressProps) => (
  <div className="h-2 w-full rounded-full bg-(--fx-surface-alt)">
    <div
      className="h-full rounded-full bg-(--fx-accent) transition-all"
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
)
