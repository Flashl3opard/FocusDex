import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { createChromeStorage } from "../utils/chromeStorage"

export const OVERLAY_STATE_KEY = "focusdex_overlay_state"

type OverlayState = {
    isOpen: boolean
    position: { x: number; y: number }
    setOpen: (open: boolean) => void
    setPosition: (position: { x: number; y: number }) => void
}

export const useOverlayStore = create<OverlayState>()(
    persist(
        (set) => ({
            isOpen: false,
            position: { x: 24, y: 120 },
            setOpen: (isOpen) => set({ isOpen }),
            setPosition: (position) => set({ position })
        }),
        {
            name: OVERLAY_STATE_KEY,
            storage: createJSONStorage(() => createChromeStorage())
        }
    )
)
