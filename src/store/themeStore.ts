import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { ThemeDefinition, ThemeTokens } from "../types"
import { createChromeStorage } from "../utils/chromeStorage"
import { getThemeById, themes } from "../themes/themes"

export const THEME_STATE_KEY = "focusdex_theme_state"

type ThemeState = {
    themes: ThemeDefinition[]
    activeThemeId: string
    customTokens: Record<string, Partial<ThemeTokens>>
    setTheme: (id: string) => void
    updateThemeTokens: (id: string, tokens: Partial<ThemeTokens>) => void
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            themes,
            activeThemeId: themes[0].id,
            customTokens: {},
            setTheme: (id) => set({ activeThemeId: id }),
            updateThemeTokens: (id, tokens) =>
                set((state) => ({
                    customTokens: {
                        ...state.customTokens,
                        [id]: { ...state.customTokens[id], ...tokens }
                    }
                }))
        }),
        {
            name: THEME_STATE_KEY,
            storage: createJSONStorage(() => createChromeStorage())
        }
    )
)

export const resolveThemeTokens = (
    themeId: string,
    customTokens: Record<string, Partial<ThemeTokens>>
) => {
    const baseTheme = getThemeById(themeId)
    return { ...baseTheme.tokens, ...customTokens[themeId] }
}
