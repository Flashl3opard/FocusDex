import { useMemo } from "react"
import { useThemeStore } from "../../store/themeStore"
import { clsx } from "../UI/clsx"
import { Badge } from "../UI/Badge"

export const ThemePicker = () => {
  const { themes, activeThemeId, setTheme } = useThemeStore()

  const grouped = useMemo(() => {
    return themes.reduce<Record<string, typeof themes>>((acc, theme) => {
      acc[theme.category] = acc[theme.category] ?? []
      acc[theme.category].push(theme)
      return acc
    }, {})
  }, [themes])

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([category, categoryThemes]) => (
        <div key={category} className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-(--fx-text)">
              {category}
            </h3>
            <Badge label={`${categoryThemes.length}`} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {categoryThemes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={clsx(
                  "relative overflow-hidden rounded-2xl border p-3 text-left transition",
                  activeThemeId === theme.id
                    ? "border-(--fx-accent)"
                    : "border-transparent hover:border-(--fx-border)"
                )}
                style={{ backgroundImage: theme.tokens.wallpaper }}
              >
                <div className="rounded-xl bg-white/70 px-2 py-1 text-[10px] font-semibold text-zinc-700">
                  {theme.name}
                </div>
                <p className="mt-6 text-[11px] text-zinc-700">
                  {theme.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
