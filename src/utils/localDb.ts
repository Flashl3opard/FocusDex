import localforage from "localforage"

export const focusdexDb = localforage.createInstance({
    name: "focusdex",
    storeName: "primary"
})

export const localDbStorage = {
    getItem: async (name: string) => {
        const value = await focusdexDb.getItem<string>(name)
        return value ?? null
    },
    setItem: async (name: string, value: string) => {
        await focusdexDb.setItem(name, value)
    },
    removeItem: async (name: string) => {
        await focusdexDb.removeItem(name)
    }
}
