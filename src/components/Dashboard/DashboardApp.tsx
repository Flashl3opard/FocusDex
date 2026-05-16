import { useThemeSync } from "../../hooks/useThemeSync"
import { ThemeShell } from "../Themes/ThemeShell"
import { ThemePicker } from "../Themes/ThemePicker"
import { BookmarkPanel } from "../Bookmarks/BookmarkPanel"
import { TimerPanel } from "../Timer/TimerPanel"
import { TodoPanel } from "../Todo/TodoPanel"
import { GlassCard } from "../UI/GlassCard"

export const DashboardApp = () => {
  useThemeSync()

  return (
    <ThemeShell className="min-h-screen p-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-(--fx-text-soft)">
              FocusDex Dashboard
            </p>
            <h1 className="text-3xl font-semibold text-(--fx-text)">
              Productivity Command Center
            </h1>
          </div>
          <GlassCard className="flex items-center gap-4 px-4 py-3">
            <p className="text-sm text-(--fx-text-soft)">Theme</p>
            <p className="text-sm font-semibold text-(--fx-text)">
              Switch from the marketplace below
            </p>
          </GlassCard>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <TodoPanel />
          <TimerPanel />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <BookmarkPanel />
          <GlassCard className="space-y-4">
            <h2 className="text-lg font-semibold text-(--fx-text)">
              Theme Marketplace
            </h2>
            <ThemePicker />
          </GlassCard>
        </section>
      </div>
    </ThemeShell>
  )
}
