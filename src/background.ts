import { getChromeStorageItem, setChromeStorageItem } from "./utils/chromeStorage"
import { clampMs } from "./utils/time"
import type { TimerState } from "./types"

const TIMER_ALARM = "focusdex_timer_tick"
const TIMER_STATE_KEY = "focusdex_timer_state"

type TimerMessage =
    | { type: "timer:start"; payload: TimerState }
    | { type: "timer:pause" }
    | { type: "timer:stop" }

const notificationIcon =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'><rect width='128' height='128' rx='28' fill='%230b0b16'/><circle cx='64' cy='64' r='42' fill='%2300f0ff' opacity='0.18'/><path d='M64 30a34 34 0 1034 34A34 34 0 0064 30zm0 10a24 24 0 11-24 24 24 24 0 0124-24z' fill='%2300f0ff'/><path d='M64 44v22l16 10' stroke='%23ff4dd8' stroke-width='6' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>"

const getTimerState = async () =>
    (await getChromeStorageItem<TimerState>(TIMER_STATE_KEY))

const setTimerState = async (state: TimerState) =>
    setChromeStorageItem(TIMER_STATE_KEY, state)

const createTickAlarm = () => {
    chrome.alarms.create(TIMER_ALARM, { periodInMinutes: 1 / 60 })
}

const clearTickAlarm = () => {
    chrome.alarms.clear(TIMER_ALARM)
}

chrome.runtime.onMessage.addListener((message: TimerMessage, _sender, send) => {
    if (message.type === "timer:start") {
        void setTimerState(message.payload)
        createTickAlarm()
        send({ ok: true })
        return true
    }

    if (message.type === "timer:pause") {
        void clearTickAlarm()
        send({ ok: true })
        return true
    }

    if (message.type === "timer:stop") {
        void clearTickAlarm()
        send({ ok: true })
        return true
    }

    return false
})

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name !== TIMER_ALARM) return

    const timerState = await getTimerState()
    if (!timerState || !timerState.isRunning || !timerState.endsAt) return

    const remainingMs = clampMs(timerState.endsAt - Date.now())
    const updatedState = {
        ...timerState,
        remainingMs
    }

    if (remainingMs <= 0) {
        updatedState.isRunning = false
        updatedState.remainingMs = 0
        clearTickAlarm()

        chrome.notifications.create({
            type: "basic",
            iconUrl: notificationIcon,
            title: "FocusDex",
            message: "Session complete. Time for a break."
        })
    }

    await setTimerState(updatedState)
})
