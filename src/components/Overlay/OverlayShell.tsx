import { useEffect, useMemo, useState } from "react"
import type { IconType } from "react-icons"
import {
  FiBookmark,
  FiCheck,
  FiCheckSquare,
  FiClock,
  FiPause,
  FiPlay,
  FiPlus,
  FiRefreshCw,
  FiTrash2
} from "react-icons/fi"
import { TbPokeball } from "react-icons/tb"
import type { PanInfo } from "framer-motion"
import { AnimatePresence, motion } from "framer-motion"
import { useBookmarkStore } from "../../store/bookmarkStore"
import { useOverlayStore } from "../../store/overlayStore"
import { useThemeStore } from "../../store/themeStore"
import { useTimerSync } from "../../hooks/useTimerSync"
import { useTimerStore } from "../../store/timerStore"
import { useTodoStore } from "../../store/todoStore"
import { formatDuration } from "../../utils/time"
import { clsx } from "../UI/clsx"

type OverlayPanel = "todo" | "timer" | "bookmark" | "theme"

const actions: Array<{
  id: OverlayPanel
  icon: IconType
  label: string
  offset: { x: number; y: number }
}> = [
  { id: "todo", icon: FiCheckSquare, label: "Tasks", offset: { x: -78, y: -18 } },
  { id: "timer", icon: FiClock, label: "Timer", offset: { x: -54, y: -76 } },
  {
    id: "bookmark",
    icon: FiBookmark,
    label: "Bookmarks",
    offset: { x: 18, y: -78 }
  },
  { id: "theme", icon: TbPokeball, label: "Themes", offset: { x: 66, y: -26 } }
]

const panelMotion = {
  initial: { opacity: 0, scale: 0.92, y: 8 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.94, y: 8 }
}

const getBookmarkAvatar = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "").slice(0, 1).toUpperCase()
  } catch {
    return "B"
  }
}

const normalizeUrl = (url: string) => {
  const trimmed = url.trim()
  if (!trimmed) return ""
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

const iconButtonClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-(--fx-border) bg-(--fx-surface-alt) text-(--fx-text) transition hover:scale-105 hover:text-(--fx-accent) disabled:cursor-not-allowed disabled:opacity-40"

const clampPosition = (position: { x: number; y: number }) => {
  if (typeof window === "undefined") return position

  const maxX = Math.max(12, window.innerWidth - 72)
  const maxY = Math.max(12, window.innerHeight - 72)

  return {
    x: Math.min(Math.max(position.x, 12), maxX),
    y: Math.min(Math.max(position.y, 12), maxY)
  }
}

export const OverlayShell = () => {
  const { isOpen, setOpen, position, setPosition } = useOverlayStore()
  const { tasks, addTask, toggleTask, deleteTask } = useTodoStore()
  const { bookmarks, addBookmark, deleteBookmark } = useBookmarkStore()
  const { themes, activeThemeId, setTheme } = useThemeStore()
  const [activePanel, setActivePanel] = useState<OverlayPanel | null>(null)
  const [taskTitle, setTaskTitle] = useState("")
  const [bookmarkTitle, setBookmarkTitle] = useState("")
  const [bookmarkUrl, setBookmarkUrl] = useState("")

  useTimerSync()
  const { remainingMs, isRunning, start, pause, stop, setDuration, durationMs } =
    useTimerStore()

  const visibleTasks = useMemo(
    () => tasks.filter((task) => !task.completed).concat(tasks.filter((task) => task.completed)),
    [tasks]
  )

  useEffect(() => {
    const nextPosition = clampPosition(position)
    if (nextPosition.x !== position.x || nextPosition.y !== position.y) {
      setPosition(nextPosition)
    }
  }, [position, setPosition])

  const handleToggleLauncher = () => {
    const nextOpen = !isOpen
    setOpen(nextOpen)
    if (!nextOpen) setActivePanel(null)
  }

  const handleOpenPanel = (panel: OverlayPanel) => {
    setActivePanel((current) => (current === panel ? null : panel))
    setOpen(true)
  }

  const handleAddTask = () => {
    if (!taskTitle.trim()) return
    addTask(taskTitle, { category: "Work", priority: "medium" })
    setTaskTitle("")
  }

  const handleAddBookmark = () => {
    const url = normalizeUrl(bookmarkUrl)
    if (!url) return

    addBookmark({
      title: bookmarkTitle.trim() || getBookmarkAvatar(url),
      url,
      tags: [],
      category: "Browser"
    })
    setBookmarkTitle("")
    setBookmarkUrl("")
  }

  const handleSaveTab = async () => {
    if (typeof chrome === "undefined" || !chrome.tabs) return
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    if (!tab?.url) return

    addBookmark({
      title: tab.title ?? new URL(tab.url).hostname,
      url: tab.url,
      tags: [],
      category: "Browser",
      icon: tab.favIconUrl
    })
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[2147483647] text-(--fx-text)">
      <motion.div
        drag
        dragMomentum={false}
        className="pointer-events-auto absolute"
        style={{ x: position.x, y: position.y }}
        onDragEnd={(
          _event: MouseEvent | TouchEvent | PointerEvent,
          info: PanInfo
        ) => setPosition(clampPosition({ x: info.point.x, y: info.point.y }))}
      >
        <AnimatePresence>
          {isOpen
            ? actions.map((action) => (
                <motion.button
                  key={action.id}
                  aria-label={action.label}
                  title={action.label}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: 1,
                    x: action.offset.x,
                    y: action.offset.y,
                    scale: 1
                  }}
                  exit={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className={clsx(
                    "absolute flex h-11 w-11 items-center justify-center rounded-full border shadow-(--fx-shadow) backdrop-blur-xl",
                    activePanel === action.id
                      ? "border-(--fx-accent) bg-(--fx-accent) text-white"
                      : "border-(--fx-border) bg-(--fx-surface) text-(--fx-text)"
                  )}
                  onClick={() => handleOpenPanel(action.id)}
                >
                  <action.icon size={19} />
                </motion.button>
              ))
            : null}
        </AnimatePresence>

        <motion.button
          aria-label="FocusDex"
          title="FocusDex"
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/80 bg-white text-red-500 shadow-(--fx-shadow)"
          onClick={handleToggleLauncher}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
        >
          <TbPokeball size={34} />
        </motion.button>

        <AnimatePresence mode="wait">
          {activePanel ? (
            <motion.aside
              key={activePanel}
              {...panelMotion}
              transition={{ duration: 0.16 }}
              className="absolute left-0 top-[72px] w-[304px] rounded-3xl border border-(--fx-border) bg-(--fx-surface) p-4 shadow-(--fx-shadow) backdrop-blur-xl"
            >
              {activePanel === "todo" ? (
                <div className="space-y-3">
                  <form
                    className="flex items-center gap-2"
                    onSubmit={(event) => {
                      event.preventDefault()
                      handleAddTask()
                    }}
                  >
                    <input
                      className="h-10 min-w-0 flex-1 rounded-full border border-(--fx-border) bg-(--fx-surface-alt) px-4 text-sm outline-none focus:border-(--fx-accent)"
                      placeholder="Task"
                      value={taskTitle}
                      onChange={(event) => setTaskTitle(event.target.value)}
                    />
                    <button
                      className={iconButtonClass}
                      type="submit"
                      aria-label="Add task"
                      title="Add"
                    >
                      <FiPlus />
                    </button>
                  </form>

                  <div className="max-h-[248px] space-y-2 overflow-y-auto pr-1">
                    {visibleTasks.slice(0, 8).map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center gap-2 rounded-2xl bg-(--fx-surface-alt) px-3 py-2"
                      >
                        <button
                          className={clsx(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                            task.completed
                              ? "border-(--fx-accent) bg-(--fx-accent) text-white"
                              : "border-(--fx-border)"
                          )}
                          onClick={() => toggleTask(task.id)}
                          aria-label="Toggle task"
                          title="Done"
                        >
                          {task.completed ? <FiCheck size={14} /> : null}
                        </button>
                        <p
                          className={clsx(
                            "min-w-0 flex-1 truncate text-sm",
                            task.completed && "line-through opacity-55"
                          )}
                        >
                          {task.title}
                        </p>
                        <button
                          className="text-(--fx-text-soft) hover:text-(--fx-accent)"
                          onClick={() => deleteTask(task.id)}
                          aria-label="Delete task"
                          title="Delete"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {activePanel === "timer" ? (
                <div className="space-y-4 text-center">
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-(--fx-border) bg-(--fx-surface-alt)">
                    <span className="font-mono text-2xl font-semibold">
                      {formatDuration(remainingMs)}
                    </span>
                  </div>
                  <div className="flex justify-center gap-2">
                    <button
                      className={iconButtonClass}
                      onClick={start}
                      disabled={isRunning}
                      aria-label="Start timer"
                      title="Start"
                    >
                      <FiPlay />
                    </button>
                    <button
                      className={iconButtonClass}
                      onClick={pause}
                      disabled={!isRunning}
                      aria-label="Pause timer"
                      title="Pause"
                    >
                      <FiPause />
                    </button>
                    <button
                      className={iconButtonClass}
                      onClick={stop}
                      aria-label="Reset timer"
                      title="Reset"
                    >
                      <FiRefreshCw />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[15, 25, 45].map((minutes) => {
                      const value = minutes * 60000
                      return (
                        <button
                          key={minutes}
                          className={clsx(
                            "rounded-full border px-3 py-1.5 text-xs font-semibold",
                            durationMs === value
                              ? "border-(--fx-accent) bg-(--fx-accent) text-white"
                              : "border-(--fx-border) bg-(--fx-surface-alt)"
                          )}
                          onClick={() => setDuration(value)}
                        >
                          {minutes}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {activePanel === "bookmark" ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <input
                      className="h-10 min-w-0 rounded-full border border-(--fx-border) bg-(--fx-surface-alt) px-4 text-sm outline-none focus:border-(--fx-accent)"
                      placeholder="URL"
                      value={bookmarkUrl}
                      onChange={(event) => setBookmarkUrl(event.target.value)}
                      onKeyDown={(event) =>
                        event.key === "Enter" && handleAddBookmark()
                      }
                    />
                    <button
                      className={iconButtonClass}
                      onClick={handleAddBookmark}
                      aria-label="Add bookmark"
                      title="Add"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  <input
                    className="h-9 w-full rounded-full border border-(--fx-border) bg-(--fx-surface-alt) px-4 text-xs outline-none focus:border-(--fx-accent)"
                    placeholder="Small label"
                    value={bookmarkTitle}
                    onChange={(event) => setBookmarkTitle(event.target.value)}
                    onKeyDown={(event) =>
                      event.key === "Enter" && handleAddBookmark()
                    }
                  />
                  <button
                    className="w-full rounded-full border border-(--fx-border) bg-(--fx-surface-alt) px-3 py-2 text-xs font-semibold text-(--fx-text-soft) transition hover:text-(--fx-accent)"
                    onClick={handleSaveTab}
                  >
                    Current tab
                  </button>

                  <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
                    {bookmarks.slice(0, 8).map((bookmark) => (
                      <div
                        key={bookmark.id}
                        className="grid grid-cols-[32px_1fr_auto] items-center gap-2 rounded-2xl bg-(--fx-surface-alt) px-3 py-2"
                      >
                        <a
                          className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-(--fx-accent) text-xs font-semibold text-white"
                          href={bookmark.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={bookmark.title}
                          style={
                            bookmark.icon
                              ? {
                                  backgroundImage: `url(${bookmark.icon})`,
                                  backgroundPosition: "center",
                                  backgroundSize: "cover"
                                }
                              : undefined
                          }
                        >
                          {bookmark.icon ? null : getBookmarkAvatar(bookmark.url)}
                        </a>
                        <a
                          className="min-w-0 text-[11px] leading-tight text-(--fx-text)"
                          href={bookmark.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span className="block truncate font-semibold">
                            {bookmark.title}
                          </span>
                          <span className="block truncate text-(--fx-text-soft)">
                            {bookmark.url.replace(/^https?:\/\//, "")}
                          </span>
                        </a>
                        <button
                          className="text-(--fx-text-soft) hover:text-(--fx-accent)"
                          onClick={() => deleteBookmark(bookmark.id)}
                          aria-label="Delete bookmark"
                          title="Delete"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {activePanel === "theme" ? (
                <div className="grid grid-cols-4 gap-3">
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      className={clsx(
                        "h-12 w-12 rounded-full border-2 shadow-sm transition hover:scale-105",
                        activeThemeId === theme.id
                          ? "border-(--fx-accent)"
                          : "border-white/70"
                      )}
                      style={{ backgroundImage: theme.tokens.orb }}
                      onClick={() => setTheme(theme.id)}
                      aria-label={theme.name}
                      title={theme.name}
                    />
                  ))}
                </div>
              ) : null}
            </motion.aside>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
