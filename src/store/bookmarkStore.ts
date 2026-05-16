import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { Bookmark } from "../types"
import { createId } from "../utils/id"
import { localDbStorage } from "../utils/localDb"

type BookmarkState = {
    bookmarks: Bookmark[]
    addBookmark: (bookmark: Omit<Bookmark, "id" | "createdAt" | "updatedAt">) => void
    updateBookmark: (id: string, updates: Partial<Bookmark>) => void
    deleteBookmark: (id: string) => void
    togglePin: (id: string) => void
}

export const useBookmarkStore = create<BookmarkState>()(
    persist(
        (set, get) => ({
            bookmarks: [],
            addBookmark: (bookmark) => {
                const now = Date.now()
                const entry: Bookmark = {
                    id: createId(),
                    createdAt: now,
                    updatedAt: now,
                    tags: [],
                    ...bookmark
                }

                set({ bookmarks: [entry, ...get().bookmarks] })
            },
            updateBookmark: (id, updates) => {
                set({
                    bookmarks: get().bookmarks.map((bookmark) =>
                        bookmark.id === id
                            ? { ...bookmark, ...updates, updatedAt: Date.now() }
                            : bookmark
                    )
                })
            },
            deleteBookmark: (id) => {
                set({ bookmarks: get().bookmarks.filter((bookmark) => bookmark.id !== id) })
            },
            togglePin: (id) => {
                set({
                    bookmarks: get().bookmarks.map((bookmark) =>
                        bookmark.id === id
                            ? { ...bookmark, pinned: !bookmark.pinned, updatedAt: Date.now() }
                            : bookmark
                    )
                })
            }
        }),
        {
            name: "focusdex_bookmarks",
            storage: createJSONStorage(() => localDbStorage)
        }
    )
)
