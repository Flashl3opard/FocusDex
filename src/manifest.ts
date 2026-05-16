export default {
    manifest_version: 3,
    name: "FocusDex",
    version: "0.1.0",
    description: "Floating productivity overlay with tasks, bookmarks, focus sessions, and themes.",
    permissions: [
        "storage",
        "tabs",
        "notifications",
        "activeTab",
        "scripting",
        "alarms"
    ],
    host_permissions: ["<all_urls>"],
    background: {
        service_worker: "background.js",
        type: "module"
    },
    action: {
        default_title: "FocusDex",
        default_popup: "popup.html"
    },
    options_ui: {
        page: "options.html",
        open_in_tab: true
    }
} satisfies chrome.runtime.ManifestV3
