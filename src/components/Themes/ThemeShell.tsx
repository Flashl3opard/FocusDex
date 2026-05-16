import type { ReactNode } from "react"
import { useLayoutEffect, useMemo, useRef } from "react"
import { useThemeStore, resolveThemeTokens } from "../../store/themeStore"
import type { ThemeTokens } from "../../types"
import { clsx } from "../UI/clsx"

const applyTokens = (element: HTMLElement, tokens: ThemeTokens) => {
  element.style.setProperty("--fx-bg", tokens.bg)
  element.style.setProperty("--fx-surface", tokens.surface)
  element.style.setProperty("--fx-surface-alt", tokens.surfaceAlt)
  element.style.setProperty("--fx-accent", tokens.accent)
  element.style.setProperty("--fx-accent-soft", tokens.accentSoft)
  element.style.setProperty("--fx-text", tokens.text)
  element.style.setProperty("--fx-text-soft", tokens.textSoft)
  element.style.setProperty("--fx-border", tokens.border)
  element.style.setProperty("--fx-shadow", tokens.shadow)
  element.style.setProperty("--fx-orb", tokens.orb)
  element.style.setProperty("--fx-wallpaper", tokens.wallpaper)
  element.style.setProperty("--fx-font-sans", tokens.fontDisplay)
  element.style.setProperty("--fx-font-mono", tokens.fontMono)
}

type ThemeShellProps = {
  children: ReactNode
  className?: string
  wallpaper?: boolean
}

export const ThemeShell = ({
  children,
  className,
  wallpaper = true
}: ThemeShellProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { activeThemeId, customTokens } = useThemeStore()

  const tokens = useMemo(
    () => resolveThemeTokens(activeThemeId, customTokens),
    [activeThemeId, customTokens]
  )

  useLayoutEffect(() => {
    if (!containerRef.current) return
    applyTokens(containerRef.current, tokens)
  }, [tokens])

  return (
    <div
      ref={containerRef}
      className={clsx("fx-root", wallpaper && "fx-wallpaper", className)}
    >
      {children}
    </div>
  )
}
