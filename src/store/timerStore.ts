import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { TimerMode, TimerSession, TimerState } from "../types"
import { createId } from "../utils/id"
import { createChromeStorage } from "../utils/chromeStorage"

export const TIMER_STATE_KEY = "focusdex_timer_state"

const defaultDurationByMode: Record<TimerMode, number> = {
    pomodoro: 25 * 60 * 1000,
    deepWork: 50 * 60 * 1000,
    custom: 30 * 60 * 1000
}

const createSession = (mode: TimerMode, durationMs: number): TimerSession => ({
    id: createId(),
    mode,
    durationMs,
    startedAt: Date.now(),
    completed: false
})

const defaultTimerState: TimerState = {
    mode: "pomodoro",
    durationMs: defaultDurationByMode.pomodoro,
    remainingMs: defaultDurationByMode.pomodoro,
    isRunning: false,
    sessions: []
}

const sendTimerMessage = async (message: {
    type: "timer:start" | "timer:pause" | "timer:stop"
    payload?: TimerState
}) => {
    if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) return
    await chrome.runtime.sendMessage(message)
}

type TimerStore = TimerState & {
    setMode: (mode: TimerMode) => void
    setDuration: (durationMs: number) => void
    start: () => Promise<void>
    pause: () => Promise<void>
    stop: () => Promise<void>
    hydrateFromStorage: (state: TimerState) => void
}

export const useTimerStore = create<TimerStore>()(
    persist(
        (set, get) => ({
            ...defaultTimerState,
            setMode: (mode) => {
                const durationMs = defaultDurationByMode[mode]
                set({ mode, durationMs, remainingMs: durationMs })
            },
            setDuration: (durationMs) => {
                set({ durationMs, remainingMs: durationMs })
            },
            start: async () => {
                const now = Date.now()
                const current = get()
                const session = createSession(current.mode, current.durationMs)
                const endsAt = now + current.remainingMs

                const state: TimerState = {
                    ...current,
                    isRunning: true,
                    startedAt: now,
                    endsAt,
                    sessions: [session, ...current.sessions]
                }

                set(state)
                await sendTimerMessage({ type: "timer:start", payload: state })
            },
            pause: async () => {
                const current = get()
                if (!current.isRunning) return

                const remainingMs = Math.max(0, (current.endsAt ?? Date.now()) - Date.now())
                const state: TimerState = {
                    ...current,
                    isRunning: false,
                    remainingMs,
                    startedAt: undefined,
                    endsAt: undefined
                }

                set(state)
                await sendTimerMessage({ type: "timer:pause" })
            },
            stop: async () => {
                const current = get()
                const state: TimerState = {
                    ...current,
                    isRunning: false,
                    remainingMs: current.durationMs,
                    startedAt: undefined,
                    endsAt: undefined
                }

                set(state)
                await sendTimerMessage({ type: "timer:stop" })
            },
            hydrateFromStorage: (state) => {
                set(state)
            }
        }),
        {
            name: TIMER_STATE_KEY,
            storage: createJSONStorage(() => createChromeStorage())
        }
    )
)

export const defaultTimerSnapshot = defaultTimerState
