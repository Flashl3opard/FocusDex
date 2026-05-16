"use client"

import { OverlayShell } from "../src/components/Overlay/OverlayShell"
import { ThemeShell } from "../src/components/Themes/ThemeShell"
import { useThemeSync } from "../src/hooks/useThemeSync"

export default function Home() {
  useThemeSync()

  return (
    <ThemeShell className="min-h-screen">
      <OverlayShell />
    </ThemeShell>
  )
}
