import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { Task, TaskCategory, TaskPriority } from "../types"
import { createId } from "../utils/id"
import { localDbStorage } from "../utils/localDb"

const defaultCategory: TaskCategory = "Work"
const defaultPriority: TaskPriority = "medium"

type TodoState = {
    tasks: Task[]
    addTask: (title: string, options?: Partial<Omit<Task, "id" | "title">>) => void
    updateTask: (id: string, updates: Partial<Task>) => void
    toggleTask: (id: string) => void
    deleteTask: (id: string) => void
    clearCompleted: () => void
}

export const useTodoStore = create<TodoState>()(
    persist(
        (set, get) => ({
            tasks: [],
            addTask: (title, options) => {
                const now = Date.now()
                const task: Task = {
                    id: createId(),
                    title: title.trim(),
                    category: options?.category ?? defaultCategory,
                    priority: options?.priority ?? defaultPriority,
                    notes: options?.notes,
                    dueAt: options?.dueAt,
                    completed: false,
                    recurrence: options?.recurrence ?? "none",
                    createdAt: now,
                    updatedAt: now
                }

                set({ tasks: [task, ...get().tasks] })
            },
            updateTask: (id, updates) => {
                set({
                    tasks: get().tasks.map((task) =>
                        task.id === id
                            ? { ...task, ...updates, updatedAt: Date.now() }
                            : task
                    )
                })
            },
            toggleTask: (id) => {
                set({
                    tasks: get().tasks.map((task) => {
                        if (task.id !== id) return task
                        const completed = !task.completed
                        return {
                            ...task,
                            completed,
                            completedAt: completed ? Date.now() : undefined,
                            updatedAt: Date.now()
                        }
                    })
                })
            },
            deleteTask: (id) => {
                set({ tasks: get().tasks.filter((task) => task.id !== id) })
            },
            clearCompleted: () => {
                set({ tasks: get().tasks.filter((task) => !task.completed) })
            }
        }),
        {
            name: "focusdex_todos",
            storage: createJSONStorage(() => localDbStorage)
        }
    )
)
