import { useMemo, useState } from "react"
import { FiBook, FiClock, FiList } from "react-icons/fi"
import { useThemeSync } from "../../hooks/useThemeSync"
import { useTimerSync } from "../../hooks/useTimerSync"
import { useBookmarkStore } from "../../store/bookmarkStore"
import { useThemeStore } from "../../store/themeStore"
import { useTimerStore } from "../../store/timerStore"
import { useTodoStore } from "../../store/todoStore"
import { formatDuration } from "../../utils/time"
import { ThemeShell } from "../Themes/ThemeShell"
import { Button } from "../UI/Button"
import { GlassCard } from "../UI/GlassCard"
import { Input } from "../UI/Input"
import { Select } from "../UI/Select"

export const PopupApp = () => {
  useThemeSync()
  useTimerSync()

  const { themes, activeThemeId, setTheme } = useThemeStore()
  const { tasks, addTask } = useTodoStore()
  const { bookmarks, addBookmark } = useBookmarkStore()
  const { remainingMs, isRunning, start } = useTimerStore()

  const [taskTitle, setTaskTitle] = useState("")

  const pending = tasks.filter((task) => !task.completed).length
  const progressText = useMemo(
    () => (isRunning ? "In session" : "Ready"),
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
    <ThemeShell className="min-h-150 w-90 p-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-(--fx-text-soft)">
              FocusDex
            </p>
            <h1 className="text-2xl font-semibold text-(--fx-text)">
              Daily Control
            </h1>
          </div>
          <Select
            value={activeThemeId}
            onChange={(event) => setTheme(event.target.value)}
          >
            {themes.map((theme) => (
              <option key={theme.id} value={theme.id}>
                {theme.name}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <GlassCard className="flex flex-col gap-2 p-3">
            <FiList className="text-(--fx-accent)" />
            <p className="text-lg font-semibold">{pending}</p>
            <p className="text-xs text-(--fx-text-soft)">Tasks</p>
          </GlassCard>
          <GlassCard className="flex flex-col gap-2 p-3">
            <FiBook className="text-(--fx-accent)" />
            <p className="text-lg font-semibold">{bookmarks.length}</p>
            <p className="text-xs text-(--fx-text-soft)">Bookmarks</p>
          </GlassCard>
          <GlassCard className="flex flex-col gap-2 p-3">
            <FiClock className="text-(--fx-accent)" />
            <p className="text-lg font-semibold">
              {formatDuration(remainingMs)}
            </p>
            <p className="text-xs text-(--fx-text-soft)">{progressText}</p>
          </GlassCard>
        </div>

        <GlassCard className="space-y-3">
          <p className="text-sm font-semibold text-(--fx-text)">
            Quick Task
          </p>
          <Input
            placeholder="Add a task"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && handleAddTask()}
          />
          <Button onClick={handleAddTask} fullWidth>
            Add Task
          </Button>
        </GlassCard>

        <GlassCard className="space-y-3">
          <p className="text-sm font-semibold text-(--fx-text)">
            Smart Bookmark
          </p>
          <Button onClick={handleSaveTab} fullWidth>
            Save Current Tab
          </Button>
        </GlassCard>

        <GlassCard className="space-y-3">
          <p className="text-sm font-semibold text-(--fx-text)">
            Focus Timer
          </p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-semibold text-(--fx-text)">
              {formatDuration(remainingMs)}
            </p>
            <p className="text-xs text-(--fx-text-soft)">{progressText}</p>
          </div>
          <Button onClick={start} disabled={isRunning} fullWidth>
            Start Session
          </Button>
        </GlassCard>
      </div>
    </ThemeShell>
  )
}
