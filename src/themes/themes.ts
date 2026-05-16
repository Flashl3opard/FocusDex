import type { ThemeDefinition } from "../types"

export const themes: ThemeDefinition[] = [
    {
        id: "pikachu",
        name: "Pikachu",
        category: "Pokemon",
        description: "Bright sparks and playful electric energy.",
        tokens: {
            bg: "#fff6c4",
            surface: "rgba(255, 255, 255, 0.78)",
            surfaceAlt: "rgba(255, 246, 196, 0.9)",
            accent: "#f7b500",
            accentSoft: "#ffe38a",
            text: "#1e1a12",
            textSoft: "#5c4a2a",
            border: "#f6d876",
            shadow: "0 20px 50px rgba(247, 181, 0, 0.22)",
            orb: "radial-gradient(circle at 30% 30%, #ffe58a, #f7b500)",
            wallpaper:
                "radial-gradient(circle at 20% 10%, rgba(255, 255, 255, 0.6), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255, 215, 102, 0.9), transparent 45%), linear-gradient(135deg, #fff2b2, #ffd76f)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "gengar",
        name: "Gengar",
        category: "Pokemon",
        description: "Mischievous neon purples with smoky depth.",
        tokens: {
            bg: "#1a0f2b",
            surface: "rgba(35, 21, 60, 0.9)",
            surfaceAlt: "rgba(52, 29, 82, 0.85)",
            accent: "#a44bff",
            accentSoft: "#4c2a73",
            text: "#f7e9ff",
            textSoft: "#b9a0d6",
            border: "#3e225c",
            shadow: "0 18px 45px rgba(102, 49, 168, 0.3)",
            orb: "radial-gradient(circle at 30% 30%, #a86cff, #5a2b86)",
            wallpaper:
                "radial-gradient(circle at 10% 20%, rgba(164, 75, 255, 0.3), transparent 55%), radial-gradient(circle at 80% 0%, rgba(64, 26, 91, 0.9), transparent 50%), linear-gradient(135deg, #140b22, #2b1542)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "squirtle",
        name: "Squirtle",
        category: "Pokemon",
        description: "Cool watery gradients with playful clarity.",
        tokens: {
            bg: "#dff6ff",
            surface: "rgba(255, 255, 255, 0.82)",
            surfaceAlt: "rgba(204, 239, 255, 0.85)",
            accent: "#2a9df4",
            accentSoft: "#b7e5ff",
            text: "#12253b",
            textSoft: "#2a5a7a",
            border: "#8fd0f6",
            shadow: "0 18px 42px rgba(42, 157, 244, 0.2)",
            orb: "radial-gradient(circle at 30% 30%, #b8e9ff, #2a9df4)",
            wallpaper:
                "radial-gradient(circle at 20% 10%, rgba(255, 255, 255, 0.8), transparent 45%), linear-gradient(135deg, #cfefff, #8cd8ff)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "charizard",
        name: "Charizard",
        category: "Pokemon",
        description: "Molten embers with bold power strokes.",
        tokens: {
            bg: "#2a1412",
            surface: "rgba(52, 23, 18, 0.92)",
            surfaceAlt: "rgba(83, 32, 24, 0.85)",
            accent: "#ff6a2c",
            accentSoft: "#ff9b66",
            text: "#ffe9da",
            textSoft: "#f1b08f",
            border: "#5a2a20",
            shadow: "0 18px 45px rgba(255, 106, 44, 0.3)",
            orb: "radial-gradient(circle at 30% 30%, #ffb18a, #ff6a2c)",
            wallpaper:
                "radial-gradient(circle at 15% 20%, rgba(255, 122, 64, 0.35), transparent 55%), linear-gradient(135deg, #1f0c0c, #3b1d18)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "cyberpunk",
        name: "Cyberpunk",
        category: "Cyberpunk",
        description: "Neon grids and electric midnight.",
        tokens: {
            bg: "#0b0b16",
            surface: "rgba(18, 18, 32, 0.92)",
            surfaceAlt: "rgba(28, 26, 48, 0.85)",
            accent: "#00f0ff",
            accentSoft: "#ff4dd8",
            text: "#eaf7ff",
            textSoft: "#9bb4ff",
            border: "#2a2d55",
            shadow: "0 20px 55px rgba(0, 240, 255, 0.25)",
            orb: "radial-gradient(circle at 30% 30%, #00f0ff, #5440ff)",
            wallpaper:
                "radial-gradient(circle at 80% 10%, rgba(255, 77, 216, 0.3), transparent 55%), linear-gradient(135deg, #050510, #1a1742)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "retro-arcade",
        name: "Retro Arcade",
        category: "Retro",
        description: "Pixel glow and synthwave nostalgia.",
        tokens: {
            bg: "#100a22",
            surface: "rgba(25, 12, 50, 0.9)",
            surfaceAlt: "rgba(42, 20, 70, 0.85)",
            accent: "#ff4d9d",
            accentSoft: "#4de6ff",
            text: "#f7f2ff",
            textSoft: "#c6b6ff",
            border: "#3b1f6a",
            shadow: "0 18px 45px rgba(255, 77, 157, 0.28)",
            orb: "radial-gradient(circle at 30% 30%, #ff7ad0, #ff4d9d)",
            wallpaper:
                "linear-gradient(180deg, #100a22 0%, #281250 100%), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.06) 0px, rgba(255, 255, 255, 0.06) 1px, transparent 1px, transparent 6px)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "ghibli",
        name: "Studio Ghibli",
        category: "Studio",
        description: "Soft skies and dreamy watercolor hues.",
        tokens: {
            bg: "#f4f8f4",
            surface: "rgba(255, 255, 255, 0.9)",
            surfaceAlt: "rgba(227, 242, 236, 0.9)",
            accent: "#4a9f92",
            accentSoft: "#b7e3d3",
            text: "#1f2d2a",
            textSoft: "#466c64",
            border: "#c4e2d6",
            shadow: "0 16px 40px rgba(74, 159, 146, 0.2)",
            orb: "radial-gradient(circle at 30% 30%, #c4efe3, #4a9f92)",
            wallpaper:
                "radial-gradient(circle at 15% 10%, rgba(255, 255, 255, 0.85), transparent 45%), linear-gradient(135deg, #e8f3ef, #c8e6d7)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "hacker-terminal",
        name: "Hacker Terminal",
        category: "Hacker",
        description: "CRT green with code rain vibes.",
        tokens: {
            bg: "#05120c",
            surface: "rgba(7, 22, 15, 0.9)",
            surfaceAlt: "rgba(10, 33, 22, 0.9)",
            accent: "#38f39f",
            accentSoft: "#1f7350",
            text: "#d6ffe8",
            textSoft: "#75d6a8",
            border: "#13412c",
            shadow: "0 18px 42px rgba(56, 243, 159, 0.2)",
            orb: "radial-gradient(circle at 30% 30%, #38f39f, #0f5a3b)",
            wallpaper:
                "linear-gradient(135deg, #05120c, #0a1f14), repeating-linear-gradient(0deg, rgba(56, 243, 159, 0.08) 0px, rgba(56, 243, 159, 0.08) 1px, transparent 1px, transparent 4px)",
            fontDisplay: "var(--fx-font-mono)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "glassmorphism",
        name: "Glassmorphism",
        category: "Glass",
        description: "Frosted panes with shimmering accents.",
        tokens: {
            bg: "#ecf0f7",
            surface: "rgba(255, 255, 255, 0.65)",
            surfaceAlt: "rgba(233, 240, 255, 0.75)",
            accent: "#5b7cfa",
            accentSoft: "#9bb0ff",
            text: "#151a2e",
            textSoft: "#4b567a",
            border: "rgba(255, 255, 255, 0.6)",
            shadow: "0 20px 50px rgba(91, 124, 250, 0.2)",
            orb: "radial-gradient(circle at 30% 30%, #ffffff, #b2c4ff)",
            wallpaper:
                "radial-gradient(circle at 10% 20%, rgba(91, 124, 250, 0.2), transparent 55%), linear-gradient(135deg, #f5f7ff, #dbe4ff)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "minimal-pro",
        name: "Minimal Professional",
        category: "Minimal",
        description: "Clean, quiet, focused workspace.",
        tokens: {
            bg: "#f7f6f3",
            surface: "rgba(255, 255, 255, 0.9)",
            surfaceAlt: "rgba(245, 243, 240, 0.9)",
            accent: "#1b1f2a",
            accentSoft: "#e5e3df",
            text: "#1b1f2a",
            textSoft: "#4f5665",
            border: "#e0ded9",
            shadow: "0 16px 40px rgba(27, 31, 42, 0.12)",
            orb: "radial-gradient(circle at 30% 30%, #f2f1ee, #b5b3ad)",
            wallpaper:
                "linear-gradient(135deg, #f8f7f4, #efece7)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    },
    {
        id: "anime-sky",
        name: "Anime Sky",
        category: "Anime",
        description: "Pastel skies with vibrant highlights.",
        tokens: {
            bg: "#fef1f9",
            surface: "rgba(255, 255, 255, 0.9)",
            surfaceAlt: "rgba(255, 228, 243, 0.9)",
            accent: "#ff6bb3",
            accentSoft: "#ffc2e2",
            text: "#2a1421",
            textSoft: "#7a3d5a",
            border: "#ffd2ea",
            shadow: "0 18px 42px rgba(255, 107, 179, 0.22)",
            orb: "radial-gradient(circle at 30% 30%, #ffd1e8, #ff6bb3)",
            wallpaper:
                "radial-gradient(circle at 20% 10%, rgba(255, 255, 255, 0.85), transparent 45%), linear-gradient(135deg, #ffe0f1, #ffc2e0)",
            fontDisplay: "var(--fx-font-sans)",
            fontMono: "var(--fx-font-mono)"
        }
    }
]

export const getThemeById = (id: string) =>
    themes.find((theme) => theme.id === id) ?? themes[0]
