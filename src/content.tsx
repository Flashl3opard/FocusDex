import type { PlasmoCSConfig } from "plasmo"
import cssText from "data-text:./styles/tailwind.css"
import { OverlayShell } from "./components/Overlay/OverlayShell"
import { ThemeShell } from "./components/Themes/ThemeShell"
import { useThemeSync } from "./hooks/useThemeSync"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"]
}

export const getStyle = () => {
  const style = document.createElement("style")
  style.textContent = cssText
  return style
}

export default function Overlay() {
  useThemeSync()

  return (
    <ThemeShell className="relative">
      <OverlayShell />
    </ThemeShell>
  )
}
