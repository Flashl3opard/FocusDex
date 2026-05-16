import { useState } from "react"
import { FiExternalLink, FiStar } from "react-icons/fi"
import { useBookmarkStore } from "../../store/bookmarkStore"
import { Button } from "../UI/Button"
import { GlassCard } from "../UI/GlassCard"
import { Input } from "../UI/Input"
import { SectionHeader } from "../UI/SectionHeader"

const getCurrentTab = async () => {
  if (typeof chrome === "undefined" || !chrome.tabs) return null
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  return tab ?? null
}

export const BookmarkPanel = () => {
  const { bookmarks, addBookmark, togglePin, deleteBookmark } =
    useBookmarkStore()
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")

  const handleAdd = () => {
    if (!title.trim() || !url.trim()) return
    addBookmark({
      title,
      url,
      tags: [],
      category: "General",
      emoji: "\ud83d\udd16"
    })
    setTitle("")
    setUrl("")
  }

  const handleSaveTab = async () => {
    const tab = await getCurrentTab()
    if (!tab?.url) return
    addBookmark({
      title: tab.title ?? "Untitled",
      url: tab.url,
      tags: [],
      category: "Browser",
      emoji: "\ud83c\udf0d"
    })
  }

  return (
    <GlassCard className="space-y-4">
      <SectionHeader
        title="Smart Bookmarks"
        subtitle={`${bookmarks.length} saved`}
        action={
          <Button variant="soft" onClick={handleSaveTab}>
            Save Tab
          </Button>
        }
      />
      <div className="space-y-3">
        <Input
          placeholder="Bookmark title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <Input
          placeholder="https://"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
        />
        <Button onClick={handleAdd} fullWidth>
          Add Bookmark
        </Button>
      </div>
      <div className="space-y-2">
        {bookmarks.length === 0 ? (
          <p className="text-sm text-(--fx-text-soft)">
            Save pages with a single tap.
          </p>
        ) : null}
        {bookmarks.map((bookmark) => (
          <div
            key={bookmark.id}
            className="flex items-center justify-between rounded-xl border border-(--fx-border) bg-(--fx-surface-alt) px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span>{bookmark.emoji ?? "\ud83d\udd16"}</span>
              <div>
                <p className="text-sm font-medium text-(--fx-text)">
                  {bookmark.title}
                </p>
                <p className="text-xs text-(--fx-text-soft)">
                  {bookmark.url}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="text-(--fx-accent)"
                onClick={() => togglePin(bookmark.id)}
                aria-label="Pin bookmark"
              >
                <FiStar
                  className={bookmark.pinned ? "fill-current" : ""}
                />
              </button>
              <a
                className="text-(--fx-text)"
                href={bookmark.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Open bookmark"
              >
                <FiExternalLink />
              </a>
              <button
                className="text-xs text-(--fx-text-soft)"
                onClick={() => deleteBookmark(bookmark.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
