export const createId = () => {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
        return crypto.randomUUID()
    }

    const time = Date.now().toString(36)
    const random = Math.random().toString(36).slice(2, 10)
    return `fx_${time}_${random}`
}
