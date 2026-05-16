import { useState } from "react"
import { useTodoStore } from "../../store/todoStore"
import type { TaskCategory, TaskPriority } from "../../types"
import { Button } from "../UI/Button"
import { GlassCard } from "../UI/GlassCard"
import { Input } from "../UI/Input"
import { Select } from "../UI/Select"
import { SectionHeader } from "../UI/SectionHeader"

const categories: TaskCategory[] = ["Work", "Study", "Personal", "Freelance"]
const priorities: TaskPriority[] = ["low", "medium", "high"]

export const TodoPanel = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTodoStore()
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState<TaskCategory>("Work")
  const [priority, setPriority] = useState<TaskPriority>("medium")

  const pending = tasks.filter((task) => !task.completed)
  const completed = tasks.filter((task) => task.completed)

  const handleAdd = () => {
    if (!title.trim()) return
    addTask(title, { category, priority })
    setTitle("")
  }

  return (
    <GlassCard className="space-y-4">
      <SectionHeader
        title="To-Do Manager"
        subtitle={`${pending.length} active • ${completed.length} completed`}
      />
      <div className="space-y-3">
        <Input
          placeholder="Add a task"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && handleAdd()}
        />
        <div className="grid grid-cols-2 gap-3">
          <Select
            value={category}
            onChange={(event) => setCategory(event.target.value as TaskCategory)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
          <Select
            value={priority}
            onChange={(event) => setPriority(event.target.value as TaskPriority)}
          >
            {priorities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>
        <Button onClick={handleAdd} fullWidth>
          Add Task
        </Button>
      </div>
      <div className="space-y-2">
        {tasks.length === 0 ? (
          <p className="text-sm text-(--fx-text-soft)">
            No tasks yet. Add your first task to get focused.
          </p>
        ) : null}
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between rounded-xl border border-(--fx-border) bg-(--fx-surface-alt) px-3 py-2"
          >
            <div>
              <p
                className={`text-sm font-medium ${
                  task.completed ? "line-through opacity-60" : ""
                }`}
              >
                {task.title}
              </p>
              <p className="text-xs text-(--fx-text-soft)">
                {task.category} • {task.priority}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="text-xs font-semibold text-(--fx-accent)"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? "Undo" : "Done"}
              </button>
              <button
                className="text-xs text-(--fx-text-soft)"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
