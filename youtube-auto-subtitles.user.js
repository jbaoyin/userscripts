// ==UserScript==
// @name         YouTube自动中文字幕
// @description  自动开启YouTube中文字幕，无中文字幕时自动翻译中文。Alt+C 手动重新检测。
// @version      3.4.1
// @author       jbaoyin
// @namespace    https://github.com/jbaoyin/userscripts
// @license      MIT
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-idle
// @downloadURL  https://github.com/jbaoyin/userscripts/raw/refs/heads/main/youtube-auto-subtitles.user.js
// @updateURL    https://github.com/jbaoyin/userscripts/raw/refs/heads/main/youtube-auto-subtitles.user.js
// ==/UserScript==

(function () {
    "use strict";

    const CHINESE = ["中文(简体)", "简体中文", "Chinese (Simplified)"];
    const TRANSLATE = ["自动翻译", "Auto-translate", "Auto translate"];
    const SUBTITLE = ["字幕", "Subtitles", "Captions"];

    const MAX_ATTEMPTS = 3;
    const RETRY_DELAY = 1200;

    let doneVideo = "";
    let running = false;

    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const normalize = t => (t || "").replace(/\s/g, "")
        .replace(/（/g, "(").replace(/）/g, ")").toLowerCase();
    const matchKeys = (text, keys) => {
        const n = normalize(text);
        return keys.some(k => n.startsWith(normalize(k)));
    };
    const isChinese = text => {
        const n = normalize(text);
        return n === "中文" || n === "中文(自动生成)" || matchKeys(text, CHINESE);
    };
    const currentVideoId = () => location.pathname === "/watch"
        ? new URLSearchParams(location.search).get("v") : null;

    function toast(message) {
        document.querySelector("#yt-auto-toast")?.remove();
        const box = document.createElement("div");
        box.id = "yt-auto-toast";
        box.textContent = message;
        Object.assign(box.style, {
            position: "fixed", top: "80px", right: "20px", zIndex: "999999",
            background: "rgba(0,0,0,.85)", color: "#fff", padding: "10px 15px",
            borderRadius: "8px", fontSize: "14px", transition: "opacity .3s ease",
            pointerEvents: "none"
        });
        document.body.appendChild(box);
        setTimeout(() => {
            box.style.opacity = "0";
            setTimeout(() => box.remove(), 300);
        }, 2500);
    }

    const hideStyle = document.createElement("style");
    hideStyle.textContent =
        ".ytp-popup.ytp-settings-menu{opacity:0!important;pointer-events:none!important}";
    hideStyle.disabled = true;
    document.head.appendChild(hideStyle);

    async function waitForFn(fn, timeout = 6000, interval = 120) {
        const start = Date.now();
        while (Date.now() - start < timeout) {
            const v = fn();
            if (v) return v;
            await sleep(interval);
        }
        return null;
    }

    const menuItems = () =>
        document.querySelectorAll(".ytp-popup.ytp-settings-menu .ytp-menuitem");
    const itemLabel = item =>
        item.querySelector(".ytp-menuitem-label")?.textContent || item.textContent;
    const itemValue = item =>
        item.querySelector(".ytp-menuitem-content")?.textContent || "";
    const findItem = keys => [...menuItems()].find(i => matchKeys(itemLabel(i), keys)) || null;
    const findChineseItem = () =>
        [...menuItems()].find(i => isChinese(itemLabel(i))) || null;

    const settingsMenu = () => document.querySelector(".ytp-popup.ytp-settings-menu");
    const menuOpen = () => {
        const m = settingsMenu();
        return !!m && m.style.display !== "none" && menuItems().length > 0;
    };

    async function openMenu() {
        if (menuOpen()) return false;
        document.querySelector(".ytp-settings-button")?.click();
        return !!(await waitForFn(menuOpen, 2500));
    }
    async function closeMenu() {
        if (!menuOpen()) return;
        document.querySelector(".ytp-settings-button")?.click();
        await waitForFn(() => !menuOpen(), 1500);
    }

    function ensureCaptionsOn() {
        const btn = document.querySelector(".ytp-subtitles-button");
        if (btn && btn.getAttribute("aria-pressed") === "false" &&
            !btn.disabled && btn.getAttribute("aria-disabled") !== "true") {
            btn.click();
        }
    }

    async function attempt(videoId) {
        const ready = await waitForFn(() =>
            document.querySelector("video") &&
            document.querySelector(".ytp-settings-button") &&
            document.querySelector(".ytp-subtitles-button"), 8000);
        if (!ready) return { done: false };
        if (currentVideoId() !== videoId) return { done: false };

        const subBtn = document.querySelector(".ytp-subtitles-button");
        if (subBtn.disabled || subBtn.getAttribute("aria-disabled") === "true") {
            return { done: true, kind: "none" };
        }

        hideStyle.disabled = false;
        let openedByUs = false;
        try {
            openedByUs = await openMenu();
            if (!menuOpen()) return { done: false };
            if (currentVideoId() !== videoId) return { done: false };

            const subtitleItem = findItem(SUBTITLE);
            if (!subtitleItem) return { done: true, kind: "none" };

            if (isChinese(itemValue(subtitleItem))) {
                ensureCaptionsOn();
                return { done: true, kind: "already" };
            }

            subtitleItem.click();
            const submenuReady = await waitForFn(() =>
                findChineseItem() || findItem(TRANSLATE) ||
                findItem(["关闭", "Off"]), 2500);
            if (!submenuReady) return { done: false };
            if (currentVideoId() !== videoId) return { done: false };

            let kind = null;
            const chineseItem = findChineseItem();
            if (chineseItem) {
                chineseItem.click();
                kind = "native";
            } else {
                const translateItem = findItem(TRANSLATE);
                if (translateItem) {
                    translateItem.click();
                    const translated = await waitForFn(findChineseItem, 2500);
                    if (translated) {
                        translated.click();
                        kind = "translate";
                    }
                }
            }
            if (!kind) return { done: true, kind: "no-option" };

            await sleep(250);
            ensureCaptionsOn();
            return { done: true, kind };
        } finally {
            if (openedByUs) await closeMenu();
            hideStyle.disabled = true;
        }
    }

    const KIND_TOAST = {
        translate: "✅ 已开启自动翻译中文（简体）",
        native: "✅ 已开启中文字幕",
        already: "✅ 已是中文字幕",
        none: "ℹ️ 当前视频没有字幕",
        "no-option": "⚠️ 没有中文或自动翻译选项，未做更改"
    };

    async function run(manual = false) {
        const videoId = currentVideoId();
        if (!videoId || videoId === doneVideo || running) return;
        running = true;
        try {
            for (let i = 0; i < MAX_ATTEMPTS; i++) {
                if (currentVideoId() !== videoId) return;
                const r = await attempt(videoId).catch(() => ({ done: false }));
                if (r.done) {
                    doneVideo = videoId;
                    if (currentVideoId() === videoId &&
                        (manual || r.kind === "translate") && KIND_TOAST[r.kind]) {
                        toast(KIND_TOAST[r.kind]);
                    }
                    return;
                }
                await sleep(RETRY_DELAY);
            }
        } finally {
            running = false;
            const now = currentVideoId();
            if (now && now !== videoId && now !== doneVideo) setTimeout(() => run(), 600);
        }
    }

    // Alt+C：手动重新检测
    window.addEventListener("keydown", e => {
        if (!e.altKey || e.code !== "KeyC" || e.isComposing) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
        if (!currentVideoId()) return;
        e.preventDefault();
        doneVideo = "";
        toast("🔄 重新检测中文字幕…");
        run(true);
    });

    window.addEventListener("yt-navigate-finish", () => setTimeout(run, 800));
    let lastHref = location.href;
    setInterval(() => {
        if (location.href !== lastHref) {
            lastHref = location.href;
            setTimeout(run, 800);
        }
    }, 1000);

    setTimeout(run, 1000);
})();
