export type TaskCategory = "Work" | "Study" | "Personal" | "Freelance"

export type TaskPriority = "low" | "medium" | "high"

export type RecurrenceRule = "none" | "daily" | "weekly" | "monthly"

export type Task = {
    id: string
    title: string
    notes?: string
    category: TaskCategory
    priority: TaskPriority
    dueAt?: number
    completed: boolean
    recurrence: RecurrenceRule
    createdAt: number
    updatedAt: number
    completedAt?: number
}

export type Bookmark = {
    id: string
    title: string
    url: string
    emoji?: string
    icon?: string
    color?: string
    category?: string
    tags: string[]
    folder?: string
    createdAt: number
    updatedAt: number
    pinned?: boolean
}

export type TimerMode = "pomodoro" | "deepWork" | "custom"

export type TimerSession = {
    id: string
    mode: TimerMode
    durationMs: number
    startedAt: number
    endedAt?: number
    completed: boolean
}

export type TimerState = {
    mode: TimerMode
    durationMs: number
    remainingMs: number
    isRunning: boolean
    startedAt?: number
    endsAt?: number
    sessions: TimerSession[]
}

export type ThemeCategory =
    | "Pokemon"
    | "Cyberpunk"
    | "Retro"
    | "Anime"
    | "Minimal"
    | "Studio"
    | "Glass"
    | "Hacker"

export type ThemeTokens = {
    bg: string
    surface: string
    surfaceAlt: string
    accent: string
    accentSoft: string
    text: string
    textSoft: string
    border: string
    shadow: string
    orb: string
    wallpaper: string
    fontDisplay: string
    fontMono: string
}

export type ThemeDefinition = {
    id: string
    name: string
    category: ThemeCategory
    description: string
    tokens: ThemeTokens
}
