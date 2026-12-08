
/* =========================
   1. LANGUAGE SETTINGS
========================= */

const translations = {
    zh: {
        description: "要命小雨",
        social: "社群平台",
        exclusive: "專屬內容",
        community: "私人社群",
        "twitter-desc": "追蹤我的最新動態",
        "fansone-desc": "華語限定專屬內容",
        "onlyfans-desc": "我的國際訂閱平台",
        "telegram-desc": "私人社群與最新消息",
        footer: "版權所有"
    },

    en: {
        description: "Damned Drizzle.",
        social: "SOCIAL MEDIA",
        exclusive: "EXCLUSIVE CONTENT",
        community: "COMMUNITY",
        "twitter-desc": "Follow my latest updates",
        "fansone-desc": "Exclusive content for Chinese fans",
        "onlyfans-desc": "Join my international page",
        "telegram-desc": "Private community and updates",
        footer: "ALL RIGHTS RESERVED"
    }
};

let currentLanguage = "zh";

const languageButton = document.getElementById("language-toggle");

if (languageButton) {
    languageButton.addEventListener("click", () => {

        currentLanguage = currentLanguage === "zh" ? "en" : "zh";

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (translations[currentLanguage][key]) {
                element.textContent = translations[currentLanguage][key];
            }

        });

        languageButton.textContent =
            currentLanguage === "zh" ? "EN / 中文" : "中文 / EN";

        // Track language switching
        if (typeof gtag === "function") {
            gtag("event", "language_switch", {
                language: currentLanguage
            });
        }

        document.documentElement.lang =
            currentLanguage === "zh" ? "zh-Hant" : "en";

    });
}


/* =========================
   2. ENTRANCE ANIMATION
========================= */

window.addEventListener("DOMContentLoaded", () => {

    document.body.classList.add("loaded");

});


/* =========================
   3. LINK CLICK TRACKING
========================= */

document.querySelectorAll(".link-card").forEach(link => {

    link.addEventListener("click", () => {

        const platform = link.dataset.platform || "unknown";
        const linkUrl = link.href;
        const linkText = link.innerText.trim();

        console.log("Platform clicked:", platform);
        console.log("Link URL:", linkUrl);

        // Google Analytics 4 event
        if (typeof gtag === "function") {

            gtag("event", "social_link_click", {
                platform: platform,
                link_url: linkUrl,
                link_text: linkText
            });

        }

    });

});


/* =========================
   4. ICON INITIALIZATION
========================= */

if (window.lucide) {
    lucide.createIcons();
}
