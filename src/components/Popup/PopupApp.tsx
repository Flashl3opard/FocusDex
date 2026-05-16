import { type ComponentType, useState } from "react"
import { FiBook, FiClock, FiGrid, FiList } from "react-icons/fi"
import { useThemeSync } from "../../hooks/useThemeSync"
import { useTimerSync } from "../../hooks/useTimerSync"
import { BookmarkPanel } from "../Bookmarks/BookmarkPanel"
import { ThemeShell } from "../Themes/ThemeShell"
import { ThemePicker } from "../Themes/ThemePicker"
import { TimerPanel } from "../Timer/TimerPanel"
import { TodoPanel } from "../Todo/TodoPanel"
import { GlassCard } from "../UI/GlassCard"
import { clsx } from "../UI/clsx"

type PopupTool = "tasks" | "timer" | "bookmarks" | "themes"

const tools: Array<{
  id: PopupTool
  label: string
  Icon: ComponentType<{ className?: string }>
  position: string
}> = [
  {
    id: "tasks",
    label: "Tasks",
    Icon: FiList,
    position: "-translate-x-[72px] -translate-y-8"
  },
  {
    id: "timer",
    label: "Timer",
    Icon: FiClock,
    position: "translate-x-[72px] -translate-y-8"
  },
  {
    id: "bookmarks",
    label: "Bookmarks",
    Icon: FiBook,
    position: "-translate-x-[72px] translate-y-12"
  },
  {
    id: "themes",
    label: "Themes",
    Icon: FiGrid,
    position: "translate-x-[72px] translate-y-12"
  }
]

const PokeballMark = ({
  expanded,
  className
}: {
  expanded?: boolean
  className?: string
}) => (
  <span
    className={clsx(
      "relative flex size-22 items-center justify-center overflow-hidden rounded-full border-4 border-zinc-950 bg-white",
      className
    )}
  >
    <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-red-600" />
    <span className="absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 bg-zinc-950" />
    <span className="relative z-10 flex size-9 items-center justify-center rounded-full border-4 border-zinc-950 bg-white">
      <span
        className={clsx(
          "size-3 rounded-full bg-zinc-950 transition",
          expanded && "scale-125 bg-(--fx-accent)"
        )}
      />
    </span>
  </span>
)

const PokeballButton = ({
  expanded,
  onClick,
  className
}: {
  expanded?: boolean
  onClick: () => void
  className?: string
}) => (
  <button
    type="button"
    aria-label={expanded ? "Close FocusDex launcher" : "Open FocusDex launcher"}
    onClick={onClick}
    className={clsx(
      "rounded-full shadow-(--fx-shadow) transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-(--fx-accent-soft)",
      className
    )}
  >
    <PokeballMark expanded={expanded} />
  </button>
)

const ToolPanel = ({ activeTool }: { activeTool: PopupTool }) => {
  if (activeTool === "tasks") return <TodoPanel />
  if (activeTool === "timer") return <TimerPanel />
  if (activeTool === "bookmarks") return <BookmarkPanel />

  return (
    <GlassCard className="space-y-4">
      <h2 className="text-lg font-semibold text-(--fx-text)">Themes</h2>
      <ThemePicker />
    </GlassCard>
  )
}

export const PopupApp = () => {
  useThemeSync()
  useTimerSync()

  const [launcherOpen, setLauncherOpen] = useState(false)
  const [activeTool, setActiveTool] = useState<PopupTool | null>(null)

  const openLauncher = () => {
    setActiveTool(null)
    setLauncherOpen((isOpen) => !isOpen)
  }

  const openTool = (tool: PopupTool) => {
    setActiveTool(tool)
    setLauncherOpen(false)
  }

  return (
    <ThemeShell
      className={clsx(
        "w-[360px] overflow-hidden p-4",
        activeTool ? "max-h-[600px] min-h-[560px] overflow-y-auto" : "h-60"
      )}
    >
      {activeTool ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setActiveTool(null)
                setLauncherOpen(true)
              }}
              className="flex items-center gap-3 rounded-full border border-(--fx-border) bg-(--fx-surface) px-3 py-2 text-sm font-semibold text-(--fx-text) shadow-(--fx-shadow) transition hover:border-(--fx-accent)"
            >
              <PokeballMark className="size-9 border-2 [&>span:nth-child(2)]:h-1 [&>span:nth-child(3)]:size-4 [&>span:nth-child(3)]:border-2 [&>span:nth-child(3)>span]:size-1.5" />
              FocusDex
            </button>
          </div>
          <ToolPanel activeTool={activeTool} />
        </div>
      ) : (
        <div className="relative flex h-full items-center justify-center">
          {tools.map(({ id, label, Icon, position }) => (
            <button
              key={id}
              type="button"
              aria-label={label}
              title={label}
              onClick={() => openTool(id)}
              className={clsx(
                "absolute flex size-14 items-center justify-center rounded-full border border-(--fx-border) bg-(--fx-surface) text-(--fx-text) opacity-0 shadow-(--fx-shadow) transition duration-200 hover:border-(--fx-accent) hover:text-(--fx-accent)",
                launcherOpen
                  ? `pointer-events-auto ${position} opacity-100`
                  : "pointer-events-none translate-x-0 translate-y-0 scale-75"
              )}
            >
              <Icon className="size-6" />
            </button>
          ))}
          <PokeballButton
            expanded={launcherOpen}
            onClick={openLauncher}
            className="z-10"
          />
        </div>
      )}
    </ThemeShell>
  )
}
