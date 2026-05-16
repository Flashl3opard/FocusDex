import { useMemo, useState } from "react"
import type { PanInfo } from "framer-motion"
import { motion } from "framer-motion"
import { FiBookmark, FiCheckSquare, FiClock } from "react-icons/fi"
import { useBookmarkStore } from "../../store/bookmarkStore"
import { useOverlayStore } from "../../store/overlayStore"
import { useTimerSync } from "../../hooks/useTimerSync"
import { useTimerStore } from "../../store/timerStore"
import { useTodoStore } from "../../store/todoStore"
import { formatDuration } from "../../utils/time"
import { Button } from "../UI/Button"
import { IconButton } from "../UI/IconButton"
import { Input } from "../UI/Input"
import { clsx } from "../UI/clsx"

const tabs = [
  { id: "todo", icon: FiCheckSquare, label: "Tasks" },
  { id: "bookmark", icon: FiBookmark, label: "Bookmarks" },
  { id: "timer", icon: FiClock, label: "Timer" }
] as const

type OverlayTab = (typeof tabs)[number]["id"]

export const OverlayShell = () => {
  const { isOpen, setOpen, position, setPosition } = useOverlayStore()
  const { addTask } = useTodoStore()
  const { addBookmark } = useBookmarkStore()
  const [activeTab, setActiveTab] = useState<OverlayTab>("todo")
  const [taskTitle, setTaskTitle] = useState("")

  useTimerSync()
  const { remainingMs, isRunning, start, pause } = useTimerStore()

  const progressText = useMemo(
    () => (isRunning ? "Running" : "Ready"),
    [isRunning]
  )

  const handleAddTask = () => {
    if (!taskTitle.trim()) return
    addTask(taskTitle, { category: "Work", priority: "medium" })
    setTaskTitle("")
  }

  const handleSaveTab = async () => {
    if (typeof chrome === "undefined" || !chrome.tabs) return
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    if (!tab?.url) return
    addBookmark({
      title: tab.title ?? "Untitled",
      url: tab.url,
      tags: [],
      category: "Browser",
      emoji: "\ud83c\udf0d"
    })
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-2147483647">
      <motion.button
        drag
        dragMomentum={false}
        className="pointer-events-auto absolute flex h-14 w-14 items-center justify-center rounded-full text-white shadow-(--fx-shadow)"
        style={{ x: position.x, y: position.y, background: "var(--fx-orb)" }}
        onClick={() => setOpen(!isOpen)}
        onDragEnd={(
          _event: MouseEvent | TouchEvent | PointerEvent,
          info: PanInfo
        ) => setPosition({ x: info.point.x, y: info.point.y })}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="text-sm font-semibold">FD</span>
      </motion.button>

      {isOpen ? (
        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 30 }}
          className="pointer-events-auto absolute right-6 top-20 w-80 rounded-2xl border border-(--fx-border) bg-(--fx-surface) p-4 shadow-(--fx-shadow) backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-(--fx-text)">
              FocusDex Overlay
            </h3>
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <IconButton
                  key={tab.id}
                  active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  aria-label={tab.label}
                >
                  <tab.icon size={16} />
                </IconButton>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className={clsx(activeTab !== "todo" && "hidden")}>
              <p className="text-xs text-(--fx-text-soft)">Quick task</p>
              <Input
                className="mt-2"
                placeholder="Add a task"
                value={taskTitle}
                onChange={(event) => setTaskTitle(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && handleAddTask()}
              />
              <Button className="mt-3 w-full" onClick={handleAddTask}>
                Add Task
              </Button>
            </div>

            <div className={clsx(activeTab !== "bookmark" && "hidden")}>
              <p className="text-xs text-(--fx-text-soft)">Smart save</p>
              <Button className="mt-3 w-full" onClick={handleSaveTab}>
                Save Current Tab
              </Button>
            </div>

            <div className={clsx(activeTab !== "timer" && "hidden")}>
              <p className="text-xs text-(--fx-text-soft)">{progressText}</p>
              <p className="mt-2 text-2xl font-semibold text-(--fx-text)">
                {formatDuration(remainingMs)}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button onClick={start} disabled={isRunning}>
                  Start
                </Button>
                <Button variant="soft" onClick={pause} disabled={!isRunning}>
                  Pause
                </Button>
              </div>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </div>
  )
}
