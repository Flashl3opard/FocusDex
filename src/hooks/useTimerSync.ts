import { useEffect } from "react"
import type { TimerState } from "../types"
import { subscribeToChromeStorage } from "../utils/chromeStorage"
import {
    defaultTimerSnapshot,
    TIMER_STATE_KEY,
    useTimerStore
} from "../store/timerStore"

export const useTimerSync = () => {
    useEffect(() => {
        return subscribeToChromeStorage(TIMER_STATE_KEY, (value) => {
            const next = (value as TimerState) ?? defaultTimerSnapshot
            useTimerStore.getState().hydrateFromStorage(next)
        })
    }, [])
}
