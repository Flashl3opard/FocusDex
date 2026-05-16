export const clampMs = (value: number) => Math.max(0, Math.round(value))

export const formatDuration = (valueMs: number) => {
    const safeMs = clampMs(valueMs)
    const totalSeconds = Math.floor(safeMs / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`
}

export const formatLongDuration = (valueMs: number) => {
    const safeMs = clampMs(valueMs)
    const totalSeconds = Math.floor(safeMs / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    if (hours <= 0) {
        return `${minutes}m ${seconds}s`
    }

    return `${hours}h ${minutes}m ${seconds}s`
}
