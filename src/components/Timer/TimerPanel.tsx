import { useMemo } from "react"
import { useTimerSync } from "../../hooks/useTimerSync"
import { useTimerStore } from "../../store/timerStore"
import { formatDuration } from "../../utils/time"
import { Button } from "../UI/Button"
import { GlassCard } from "../UI/GlassCard"
import { Progress } from "../UI/Progress"
import { SectionHeader } from "../UI/SectionHeader"

const modeLabels = {
  pomodoro: "Pomodoro",
  deepWork: "Deep Work",
  custom: "Custom"
}

export const TimerPanel = () => {
  useTimerSync()
  const {
    mode,
    durationMs,
    remainingMs,
    isRunning,
    setMode,
    setDuration,
    start,
    pause,
    stop
  } = useTimerStore()

  const progress = useMemo(() => {
    if (durationMs <= 0) return 0
    return ((durationMs - remainingMs) / durationMs) * 100
  }, [durationMs, remainingMs])

  return (
    <GlassCard className="space-y-4">
      <SectionHeader
        title="Focus Timer"
        subtitle="Pomodoro, deep work, and custom sessions"
      />
      <div className="flex flex-wrap gap-2">
        {Object.entries(modeLabels).map(([key, label]) => (
          <Button
            key={key}
            variant={mode === key ? "primary" : "soft"}
            onClick={() => setMode(key as keyof typeof modeLabels)}
          >
            {label}
          </Button>
        ))}
      </div>
      <div className="space-y-2">
        <div className="flex items-end justify-between">
          <p className="text-3xl font-semibold text-(--fx-text)">
            {formatDuration(remainingMs)}
          </p>
          <p className="text-sm text-(--fx-text-soft)">
            {Math.round(durationMs / 60000)} min
          </p>
        </div>
        <Progress value={progress} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Button onClick={start} disabled={isRunning}>
          Start
        </Button>
        <Button variant="soft" onClick={pause} disabled={!isRunning}>
          Pause
        </Button>
        <Button variant="ghost" onClick={stop}>
          Reset
        </Button>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--fx-text-soft)">
          Custom Duration
        </p>
        <div className="grid grid-cols-3 gap-2">
          {[15, 30, 45].map((minutes) => (
            <Button
              key={minutes}
              variant={durationMs === minutes * 60000 ? "primary" : "soft"}
              onClick={() => setDuration(minutes * 60000)}
            >
              {minutes}m
            </Button>
          ))}
        </div>
      </div>
    </GlassCard>
  )
}
