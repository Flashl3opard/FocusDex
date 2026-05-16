type ChromeStorageValue = Record<string, unknown> | string | number | boolean | null

export const isChromeStorageAvailable = () =>
    typeof chrome !== "undefined" && !!chrome.storage?.local

export const getChromeStorageItem = async <T = ChromeStorageValue>(key: string) => {
    if (!isChromeStorageAvailable()) return null

    const result = await chrome.storage.local.get(key)
    return (result?.[key] as T) ?? null
}

export const setChromeStorageItem = async (key: string, value: ChromeStorageValue) => {
    if (!isChromeStorageAvailable()) return

    await chrome.storage.local.set({ [key]: value })
}

export const removeChromeStorageItem = async (key: string) => {
    if (!isChromeStorageAvailable()) return

    await chrome.storage.local.remove(key)
}

export const subscribeToChromeStorage = (
    key: string,
    callback: (value: ChromeStorageValue | null) => void
) => {
    if (!isChromeStorageAvailable()) return () => { }

    const listener = (changes: Record<string, chrome.storage.StorageChange>) => {
        if (!changes[key]) return

        callback(changes[key].newValue ?? null)
    }

    chrome.storage.onChanged.addListener(listener)
    return () => chrome.storage.onChanged.removeListener(listener)
}

export const createChromeStorage = () => ({
    getItem: async (name: string) => {
        const value = await getChromeStorageItem(name)
        return value ? JSON.stringify(value) : null
    },
    setItem: async (name: string, value: string) => {
        await setChromeStorageItem(name, JSON.parse(value))
    },
    removeItem: async (name: string) => {
        await removeChromeStorageItem(name)
    }
})
