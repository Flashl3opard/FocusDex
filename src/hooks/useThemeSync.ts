import { useEffect } from "react"
import type { ThemeDefinition } from "../types"
import { subscribeToChromeStorage } from "../utils/chromeStorage"
import { THEME_STATE_KEY, useThemeStore } from "../store/themeStore"

export const useThemeSync = () => {
    useEffect(() => {
        return subscribeToChromeStorage(THEME_STATE_KEY, (value) => {
            if (!value || typeof value !== "object") return
            const next = value as {
                state: { activeThemeId: string; themes: ThemeDefinition[] }
            }
            if (!next.state?.activeThemeId) return
            useThemeStore.setState((state) => ({
                ...state,
                activeThemeId: next.state.activeThemeId
            }))
        })
    }, [])
}
