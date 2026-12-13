
/* ===== JS: assets/js/robbie-header.js ===== */
(() => {
    "use strict";

    /* ==========================================
       ROBBIE CALVIN
       SIGNATURE NAVIGATION SYSTEM
       ========================================== */

    const CONFIG = {

        brand: "ROBBIECALVIN.",
        accent: "#c4a5ff",
        accentRGB: "196,165,255",

        desktopRail: true,
        hideOnScroll: true,
        scrollProgress: true,

        contactURL: "/intake/",
        githubURL: "https://github.com/robbiecalvin",

        mobileBreakpoint: 1000

    };

    /* ==========================================
       PAGE DIRECTORY
       ========================================== */

    const PAGES = [

        {
            name: "Home",
            url: "/",
            icon: "home",
            category: "Explore",
            description: "Where it all begins."
        },
        {
            name: "Vibe Coding",
            url: "/vibecoding/",
            icon: "apps",
            category: "Explore",
            description: "Software built differently."
        },
        {
            name: "SEO & AEO",
            url: "/aeoseo/",
            icon: "globe",
            category: "Explore",
            description: "Extraordinary digital experiences."
        },
        {
            name: "Plugins",
            url: "/plugins/",
            icon: "plugin",
            category: "Explore",
            description: "Extend what's possible."
        },
        {
            name: "WordPress Management",
            url: "/wpmanagement/",
            icon: "flask",
            category: "Explore",
            description: "Experiments, ideas and innovation."
        },
        {
            name: "Journal",
            url: "/blog/",
            icon: "sparkles",
            category: "Explore",
            description: "Creativity without boundaries."
        },
        {
            name: "$100 Landing Pages",
            url: "/landingpages/",
            icon: "briefcase",
            category: "Services",
            description: "Turn ambitious ideas into reality."
        },
        {
            name: "About Me",
            url: "/aboutme/",
            icon: "bolt",
            category: "Explore",
            description: "Premium design. Accessible pricing.",
            featured: true
        }

    ];

    const sourceScript = document.currentScript;

    /* ==========================================
       SVG ICON LIBRARY
       ========================================== */

    const paths = {

        home: '<path d="m3 10 9-7 9 7v11H3Z"/><path d="M9 21v-8h6v8"/>',

        apps: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',

        globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',

        plugin: '<path d="M8 3v5M16 3v5M5 8h14v3a7 7 0 0 1-14 0ZM12 18v4"/>',

        flask: '<path d="M9 3h6M10 3v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10"/>',

        sparkles: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',

        briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 13h18"/>',

        bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7Z"/>',

        code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18"/>',

        server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 7h6M11 18h6"/>',

        layers: '<path d="m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',

        mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/>',

        cart: '<path d="M2 3h3l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>',

        audio: '<path d="M3 10v4M7 6v12M12 2v20M17 6v12M21 10v4"/>',

        rocket: '<path d="M12 16 8 12C11 5 16 2 22 2c0 6-3 11-10 14ZM8 12H3l-1 5 7-2M12 16v5l5 1 1-7M5 19l-3 3"/>',

        users: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 4a4 4 0 0 1 0 8M22 21v-3a6 6 0 0 0-4-5"/>',

        keyboard: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h1M11 9h1M16 9h1M6 13h1M11 13h1M16 13h1M8 16h8"/>',

        key: '<circle cx="8" cy="8" r="5"/><path d="m12 12 9 9M16 16l3-3M19 19l3-3"/>',

        eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',

        user: '<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',

        mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',

        search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',

        arrow: '<path d="M5 19 19 5M5 5h14v14"/>',

        chevron: '<path d="m9 18 6-6-6-6"/>',

        close: '<path d="m6 6 12 12M18 6 6 18"/>',

        menu: '<path d="M3 7h18M3 12h13M3 17h18"/>',

        github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.3A5.7 5.7 0 0 0 19.3 4 5.3 5.3 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 0 3.8.5 3.8.5A5.3 5.3 0 0 0 3.7 4 5.7 5.7 0 0 0 2.2 8c0 5.7 3.5 6.9 6.8 7.3A3.5 3.5 0 0 0 8 18v4"/>'

    };

    function icon(name) {

        return `
            <svg viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true">
                ${paths[name] || paths.arrow}
            </svg>
        `;

    }

    function initializeHeader() {

        if (document.getElementById("rch-header")) return;

        /* ==========================================
           CSS
           ========================================== */

        const style = document.createElement("style");

        style.id = "rch-global-styles";

        style.textContent = `

        #rch-root {

            --rch-accent: ${CONFIG.accent};
            --rch-rgb: ${CONFIG.accentRGB};
            --rch-bg: #09080e;
            --rch-surface: #15111e;
            --rch-text: #f8f5ff;
            --rch-muted: #aaa2b7;
            --rch-border: rgba(var(--rch-rgb), .14);
            --rch-ease: cubic-bezier(.2,.8,.2,1);
            --rch-height: 78px;
            --rch-offset: 0px;

            color: var(--rch-text);

            font-family: Inter, -apple-system,
                BlinkMacSystemFont, "Segoe UI", sans-serif;

            line-height: 1.5;
            text-align: left;

        }

        #rch-root *,
        #rch-root *::before,
        #rch-root *::after {
            box-sizing: border-box;
        }

        #rch-root a {
            text-decoration: none;
            color: inherit;
        }

        #rch-root nav {
            display: block;
        }

        #rch-root button,
        #rch-root input {
            font: inherit;
        }

        #rch-root button {
            cursor: pointer;
        }

        #rch-root button:focus-visible,
        #rch-root a:focus-visible,
        #rch-root input:focus-visible {
            outline: 2px solid var(--rch-accent);
            outline-offset: 4px;
        }

        #rch-root svg {
            width: 20px;
            height: 20px;
            flex-shrink: 0;
        }

        #rch-root [hidden] {
            display: none !important;
        }

        /* ==========================================
           HEADER BAR
           ========================================== */

        #rch-header {
            position: fixed;
            z-index: 9900;
            top: var(--rch-offset);
            left: 0;
            right: 0;
            height: var(--rch-height);
            background: rgba(9,8,14,.78);
            backdrop-filter: blur(24px) saturate(150%);
            -webkit-backdrop-filter: blur(24px) saturate(150%);
            border-bottom: 1px solid var(--rch-border);
            transition:
                transform .45s var(--rch-ease),
                background .3s,
                box-shadow .3s;
        }

        #rch-header.rch-scrolled {
            background: rgba(9,8,14,.94);
            box-shadow: 0 12px 45px #00000035;
        }

        #rch-header.rch-hidden {
            transform: translateY(calc(-100% - var(--rch-offset)));
        }

        #rch-header:focus-within {
            transform: none;
        }

        #rch-root .rch-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: min(1600px, calc(100% - 80px));
            height: 100%;
            margin: auto;
            gap: 25px;
        }

        #rch-root .rch-spacer {
            height: var(--rch-height);
        }

        /* ==========================================
           BRAND
           ========================================== */

        #rch-root .rch-brand {
            display: inline-flex;
            align-items: center;
            gap: 13px;
            flex-shrink: 0;
        }

        #rch-root .rch-logo {
            position: relative;
            display: grid;
            place-items: center;
            width: 43px;
            height: 43px;
            overflow: hidden;
            border-radius: 12px;
            border: 1px solid rgba(var(--rch-rgb),.3);
            background:
                radial-gradient(
                    circle at 25% 15%,
                    rgba(var(--rch-rgb),.2),
                    transparent 70%
                ),
                #15101f;
            color: var(--rch-text);
            font-size: 19px;
            font-weight: 950;
            letter-spacing: -.12em;
            box-shadow: 0 0 25px rgba(var(--rch-rgb),.08);
            transition: transform .4s var(--rch-ease);
        }

        #rch-root .rch-logo-image {
            position: relative;
            z-index: 1;
            display: block;
            width: 100% !important;
            height: 100% !important;
            min-width: 0;
            min-height: 0;
            max-width: none;
            object-fit: contain !important;
            object-position: center;
            padding: 4px;
        }

        #rch-root .rch-logo::before {
            content: "";
            position: absolute;
            width: 160%;
            height: 160%;
            background: conic-gradient(
                transparent 70%,
                rgba(var(--rch-rgb),.2),
                transparent
            );
            animation: rch-logo-spin 8s linear infinite;
        }

        @keyframes rch-logo-spin {
            to { transform: rotate(360deg); }
        }

        #rch-root .rch-logo span {
            position: relative;
        }

        #rch-root .rch-logo b {
            color: var(--rch-accent);
        }

        #rch-root .rch-brand:hover .rch-logo {
            transform: rotate(-7deg) scale(1.05);
        }

        #rch-root .rch-wordmark {
            font-size: 17px;
            font-weight: 900;
            letter-spacing: -.065em;
            line-height: 1.15;
            white-space: nowrap;
        }

        #rch-root .rch-wordmark span {
            color: var(--rch-accent);
        }

        #rch-root .rch-brand-caption {
            margin-top: 5px;
            color: var(--rch-muted);
            font-size: 7px;
            font-weight: 600;
            letter-spacing: .2em;
        }

        /* ==========================================
           DESKTOP NAVIGATION
           ========================================== */

        #rch-root .rch-desktop-nav {
            display: flex;
            align-items: center;
            gap: 28px;
        }

        #rch-root .rch-nav-link {
            position: relative;
            padding: 12px 0;
            color: var(--rch-muted);
            font-size: 12px;
            font-weight: 550;
            white-space: nowrap;
            transition: color .25s;
        }

        #rch-root .rch-nav-link::after {
            content: "";
            position: absolute;
            bottom: 4px;
            left: 0;
            right: 0;
            height: 1px;
            background: var(--rch-accent);
            transform: scaleX(0);
            transition: transform .3s var(--rch-ease);
        }

        #rch-root .rch-nav-link:hover,
        #rch-root .rch-nav-link.rch-active {
            color: var(--rch-text);
        }

        #rch-root .rch-nav-link:hover::after,
        #rch-root .rch-nav-link.rch-active::after {
            transform: scaleX(1);
        }

        /* ==========================================
           HEADER CONTROLS
           ========================================== */

        #rch-root .rch-controls {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        #rch-root .rch-icon-button {
            position: relative;
            display: grid;
            place-items: center;
            flex-shrink: 0;
            width: 40px;
            height: 40px;
            padding: 0;
            border: 1px solid var(--rch-border);
            border-radius: 9px;
            background: rgba(255,255,255,.025);
            color: var(--rch-muted);
            transition: background .25s,
                border-color .25s,
                color .25s;
        }

        #rch-root .rch-icon-button:hover {
            background: rgba(var(--rch-rgb),.08);
            border-color: var(--rch-accent);
            color: var(--rch-accent);
        }

        #rch-root .rch-menu-button {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-height: 40px;
            padding: 0 14px;
            border: 1px solid var(--rch-border);
            border-radius: 9px;
            background: rgba(255,255,255,.025);
            color: var(--rch-text);
            font-size: 11px;
            font-weight: 650;
        }

        #rch-root .rch-menu-button:hover {
            border-color: var(--rch-accent);
        }

        #rch-root .rch-menu-button svg {
            width: 17px;
            height: 17px;
        }

        #rch-root .rch-cta {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            min-height: 42px;
            padding: 0 19px;
            border-radius: 8px;
            background: var(--rch-accent);
            color: #100c18;
            font-size: 12px;
            font-weight: 800;
            white-space: nowrap;
            box-shadow: 0 5px 25px rgba(var(--rch-rgb),.15);
            transition: transform .25s var(--rch-ease),
                box-shadow .25s;
        }

        #rch-root .rch-cta:hover {
            box-shadow: 0 8px 35px rgba(var(--rch-rgb),.35);
            transform: translateY(-2px);
        }

        #rch-root .rch-cta svg {
            width: 15px;
            height: 15px;
        }

        /* ==========================================
           READING PROGRESS
           ========================================== */

        #rch-root .rch-progress {
            position: absolute;
            bottom: -1px;
            left: 0;
            right: 0;
            height: 2px;
            pointer-events: none;
        }

        #rch-root .rch-progress-fill {
            width: 100%;
            height: 100%;
            transform: scaleX(0);
            transform-origin: left;
            background: linear-gradient(
                90deg,
                rgba(var(--rch-rgb),.3),
                var(--rch-accent),
                #ffffff
            );
            box-shadow: 0 0 10px var(--rch-accent);
        }

        /* ==========================================
           DESKTOP NAVIGATION RAIL
           ========================================== */

        #rch-root .rch-rail {
            position: fixed;
            z-index: 9800;
            right: 18px;
            top: 50%;
            transform: translateY(-50%);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 7px;
            padding: 9px;
            border: 1px solid var(--rch-border);
            border-radius: 15px;
            background: rgba(12,10,18,.86);
            backdrop-filter: blur(18px);
            box-shadow: 0 12px 40px #00000025;
        }

        #rch-root .rch-rail-link {
            position: relative;
            display: grid;
            place-items: center;
            width: 39px;
            height: 39px;
            border-radius: 9px;
            color: var(--rch-muted);
            transition: background .25s,
                color .25s,
                transform .25s;
        }

        #rch-root .rch-rail-link svg {
            width: 17px;
            height: 17px;
        }

        #rch-root .rch-rail-link:hover,
        #rch-root .rch-rail-link.rch-active {
            background: rgba(var(--rch-rgb),.1);
            color: var(--rch-accent);
        }

        #rch-root .rch-rail-link.rch-active::before {
            content: "";
            position: absolute;
            right: -10px;
            width: 2px;
            height: 18px;
            border-radius: 3px;
            background: var(--rch-accent);
            box-shadow: 0 0 8px var(--rch-accent);
        }

        #rch-root .rch-rail-tooltip {
            position: absolute;
            right: calc(100% + 15px);
            padding: 7px 12px;
            border: 1px solid var(--rch-border);
            border-radius: 7px;
            background: #15111e;
            color: var(--rch-text);
            font-size: 11px;
            white-space: nowrap;
            opacity: 0;
            transform: translateX(5px);
            pointer-events: none;
            transition: opacity .2s, transform .2s;
        }

        #rch-root .rch-rail-link:hover .rch-rail-tooltip,
        #rch-root .rch-rail-link:focus-visible .rch-rail-tooltip {
            opacity: 1;
            transform: none;
        }

        #rch-root .rch-rail-divider {
            width: 24px;
            height: 1px;
            background: var(--rch-border);
            margin: 3px 0;
        }

        /* ==========================================
           OVERLAY & MENU
           ========================================== */

        #rch-root .rch-overlay {
            position: fixed;
            z-index: 9950;
            inset: 0;
            background: rgba(4,3,8,.78);
            backdrop-filter: blur(12px);
            opacity: 0;
            transition: opacity .3s;
        }

        #rch-root .rch-overlay.rch-open {
            opacity: 1;
        }

        #rch-root .rch-menu {
            position: fixed;
            z-index: 9960;
            top: var(--rch-offset);
            right: 0;
            bottom: 0;
            width: min(850px,100%);
            overflow-y: auto;
            overscroll-behavior: contain;
            background:
                radial-gradient(
                    ellipse at 100% 0,
                    rgba(var(--rch-rgb),.08),
                    transparent 55%
                ),
                #0d0b13;
            border-left: 1px solid var(--rch-border);
            transform: translateX(102%);
            transition: transform .5s var(--rch-ease);
            scrollbar-width: thin;
            scrollbar-color:
                rgba(var(--rch-rgb),.25) transparent;
            box-sizing: border-box;
        }

        #rch-root .rch-category,
        #rch-root .rch-menu-grid,
        #rch-root .rch-menu-card {
            min-width: 0;
        }

        #rch-root .rch-menu.rch-open {
            transform: translateX(0);
        }

        #rch-root .rch-menu-inner {
            padding: 35px 45px;
        }

        #rch-root .rch-menu-heading {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            padding-bottom: 25px;
            border-bottom: 1px solid var(--rch-border);
        }

        #rch-root .rch-eyebrow {
            color: var(--rch-accent);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: .2em;
            text-transform: uppercase;
        }

        #rch-root .rch-menu-title {
            margin: 10px 0 0;
            color: var(--rch-text);
            font-size: clamp(27px,4vw,44px);
            font-weight: 850;
            line-height: 1.1;
            letter-spacing: -.055em;
        }

        /* ==========================================
           FEATURED SERVICE
           ========================================== */

        #rch-root .rch-feature {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            overflow: hidden;
            margin: 28px 0;
            padding: 25px;
            border: 1px solid rgba(var(--rch-rgb),.25);
            border-radius: 13px;
            background:
                radial-gradient(
                    ellipse at 100% 50%,
                    rgba(var(--rch-rgb),.13),
                    transparent 65%
                ),
                rgba(var(--rch-rgb),.025);
            transition: border-color .25s,
                transform .25s;
        }

        #rch-root .rch-feature:hover {
            border-color: var(--rch-accent);
            transform: translateY(-2px);
        }

        #rch-root .rch-feature-title {
            margin: 8px 0;
            font-size: 22px;
            font-weight: 800;
            letter-spacing: -.045em;
        }

        #rch-root .rch-feature-description {
            color: var(--rch-muted);
            font-size: 12px;
        }

        #rch-root .rch-feature-price {
            color: var(--rch-accent);
            font-size: clamp(35px,5vw,60px);
            font-weight: 900;
            letter-spacing: -.08em;
        }

        /* ==========================================
           MEGA MENU CARDS
           ========================================== */

        #rch-root .rch-category {
            margin: 30px 0;
        }

        #rch-root .rch-category-title {
            display: flex;
            align-items: center;
            gap: 15px;
            margin: 0 0 15px;
            color: var(--rch-muted);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: .15em;
            text-transform: uppercase;
        }

        #rch-root .rch-category-title::after {
            content: "";
            flex: 1;
            height: 1px;
            background: var(--rch-border);
        }

        #rch-root .rch-menu-grid {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 10px;
        }

        #rch-root .rch-menu-card {
            display: flex;
            align-items: center;
            gap: 13px;
            min-width: 0;
            min-height: 78px;
            padding: 14px;
            border: 1px solid var(--rch-border);
            border-radius: 10px;
            background: rgba(255,255,255,.018);
            transition: background .25s,
                border-color .25s,
                transform .25s var(--rch-ease);
        }

        #rch-root .rch-menu-card:hover {
            background: rgba(var(--rch-rgb),.06);
            border-color: rgba(var(--rch-rgb),.4);
            transform: translateY(-2px);
        }

        #rch-root .rch-menu-card.rch-active {
            border-color: var(--rch-accent);
            background: rgba(var(--rch-rgb),.07);
        }

        #rch-root .rch-card-icon {
            display: grid;
            place-items: center;
            flex-shrink: 0;
            width: 40px;
            height: 40px;
            border-radius: 9px;
            background: rgba(var(--rch-rgb),.065);
            border: 1px solid var(--rch-border);
            color: var(--rch-accent);
        }

        #rch-root .rch-card-copy {
            flex: 1;
            min-width: 0;
        }

        #rch-root .rch-card-title {
            color: var(--rch-text);
            font-size: 13px;
            font-weight: 700;
        }

        #rch-root .rch-card-description {
            margin-top: 4px;
            color: var(--rch-muted);
            font-size: 10px;
            line-height: 1.5;
        }

        #rch-root .rch-card-arrow {
            color: var(--rch-muted);
            transition: transform .25s,
                color .25s;
        }

        #rch-root .rch-card-arrow svg {
            width: 15px;
            height: 15px;
        }

        #rch-root .rch-menu-card:hover .rch-card-arrow {
            transform: translateX(3px);
            color: var(--rch-accent);
        }

        /* ==========================================
           MENU FOOTER
           ========================================== */

        #rch-root .rch-menu-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            margin-top: 35px;
            padding: 25px 0;
            border-top: 1px solid var(--rch-border);
        }

        #rch-root .rch-menu-footer-copy {
            color: var(--rch-muted);
            font-size: 11px;
        }

        #rch-root .rch-menu-footer-copy strong {
            display: block;
            margin-bottom: 5px;
            color: var(--rch-text);
            font-size: 14px;
        }

        /* ==========================================
           COMMAND PALETTE
           ========================================== */

        #rch-root .rch-command {
            position: fixed;
            z-index: 9970;
            top: 15%;
            left: 50%;
            width: min(600px,calc(100% - 32px));
            max-height: 75vh;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            transform: translate(-50%,-12px) scale(.98);
            opacity: 0;
            border: 1px solid rgba(var(--rch-rgb),.25);
            border-radius: 17px;
            background: #100d18;
            box-shadow: 0 30px 100px #00000090;
            transition: opacity .25s,
                transform .25s var(--rch-ease);
        }

        #rch-root .rch-command.rch-open {
            opacity: 1;
            transform: translate(-50%,0) scale(1);
        }

        #rch-root .rch-search-row {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 20px;
            border-bottom: 1px solid var(--rch-border);
            color: var(--rch-accent);
        }

        #rch-root .rch-search-input {
            flex: 1;
            min-width: 0;
            width: 100%;
            padding: 5px 0;
            border: 0;
            outline: none;
            background: transparent;
            color: var(--rch-text);
            font-size: 16px;
        }

        #rch-root .rch-search-input::placeholder {
            color: var(--rch-muted);
        }

        #rch-root .rch-key {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 26px;
            padding: 4px 7px;
            border: 1px solid var(--rch-border);
            border-radius: 5px;
            background: rgba(255,255,255,.04);
            color: var(--rch-muted);
            font-size: 10px;
        }

        #rch-root .rch-results {
            overflow-y: auto;
            min-height: 100px;
            padding: 10px;
        }

        #rch-root .rch-result {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            border-radius: 8px;
            color: var(--rch-muted);
            font-size: 13px;
        }

        #rch-root .rch-result.rch-selected,
        #rch-root .rch-result:hover {
            background: rgba(var(--rch-rgb),.1);
            color: var(--rch-text);
        }

        #rch-root .rch-result svg {
            color: var(--rch-accent);
        }

        #rch-root .rch-result-name {
            flex: 1;
        }

        #rch-root .rch-result-category {
            color: var(--rch-muted);
            font-size: 10px;
        }

        #rch-root .rch-empty {
            padding: 35px 15px;
            text-align: center;
            color: var(--rch-muted);
            font-size: 13px;
        }

        #rch-root .rch-command-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 12px 18px;
            border-top: 1px solid var(--rch-border);
            color: var(--rch-muted);
            font-size: 10px;
        }

        #rch-root .rch-keyboard-hints {
            display: flex;
            align-items: center;
            gap: 7px;
        }

        /* ==========================================
           RESPONSIVE
           ========================================== */

        @media (max-width:1250px) {

            #rch-root .rch-desktop-nav {
                gap: 18px;
            }

            #rch-root .rch-inner {
                width: calc(100% - 48px);
                gap: 16px;
            }

        }

        @media (max-width:${CONFIG.mobileBreakpoint}px) {

            #rch-root {
                --rch-height: 68px;
            }

            #rch-root .rch-desktop-nav,
            #rch-root .rch-rail {
                display: none;
            }

            #rch-root .rch-inner {
                width: calc(100% - 32px);
            }

            #rch-root .rch-logo {
                width: 38px;
                height: 38px;
                font-size: 17px;
            }

            #rch-root .rch-wordmark {
                font-size: 15px;
            }

            #rch-root .rch-menu {
                width: min(650px,100%);
            }

        }

        @media (max-width:600px) {

            #rch-root .rch-brand {
                gap: 9px;
            }

            #rch-root .rch-brand-caption {
                font-size: 6px;
                letter-spacing: .12em;
            }

            #rch-root .rch-controls {
                gap: 7px;
            }

            #rch-root .rch-header-cta {
                display: none;
            }

            #rch-root .rch-menu-button {
                width: 40px;
                padding: 0;
            }

            #rch-root .rch-menu-label {
                display: none;
            }

            #rch-root .rch-menu-inner {
                padding: 25px 20px;
            }

            #rch-root .rch-menu-heading {
                align-items: flex-start;
            }

            #rch-root .rch-menu-title {
                max-width: 12ch;
                font-size: clamp(27px, 9vw, 38px);
            }

            #rch-root .rch-menu-grid {
                grid-template-columns: 1fr;
            }

            #rch-root .rch-menu-card {
                width: 100%;
            }

            #rch-root .rch-menu-card {
                min-height: 72px;
            }

            #rch-root .rch-feature {
                align-items: flex-start;
                flex-direction: column;
                padding: 18px;
            }

            #rch-root .rch-feature-title {
                font-size: 18px;
            }

            #rch-root .rch-feature-price {
                align-self: flex-end;
                font-size: 42px;
            }

            #rch-root .rch-menu-footer {
                align-items: flex-start;
                flex-direction: column;
            }

            #rch-root .rch-menu-footer .rch-cta {
                width: 100%;
            }

            #rch-root .rch-command {
                top: 10%;
            }

            #rch-root .rch-keyboard-hints {
                display: none;
            }

        }

        @media (max-width:350px) {

            #rch-root .rch-wordmark {
                font-size: 12px;
            }

            #rch-root .rch-brand-caption {
                display: none;
            }

            #rch-root .rch-inner {
                width: calc(100% - 20px);
                gap: 8px;
            }

        }

        @media (prefers-reduced-motion:reduce) {

            #rch-root *,
            #rch-root *::before,
            #rch-root *::after {
                animation: none !important;
                transition: none !important;
            }

        }

        `;

        style.textContent += `
            #rch-root .rch-menu-grid { grid-template-columns: 1fr; gap: 0; }
            #rch-root .rch-menu-card { min-height: 0; padding: 14px 4px; border: 0; border-bottom: 1px solid var(--rch-border); border-radius: 0; background: transparent; }
            #rch-root .rch-menu-card:hover { transform: translateX(4px); }
            #rch-root .rch-card-icon { width: 28px; height: 28px; border: 0; background: transparent; }
            #rch-root .rch-card-title { font-size: 15px; font-weight: 750; }
            #rch-root .rch-card-description { display: none !important; }
        `;

        if (!document.getElementById(style.id)) {
            document.head.appendChild(style);
        }

        /* ==========================================
           ACTIVE PAGE DETECTION
           ========================================== */

        const normalize = path =>
            path.replace(/\/+$/, "") || "/";

        const currentPath = normalize(location.pathname);

        function isActive(url) {

            const path = normalize(
                new URL(url, location.origin).pathname
            );

            return currentPath === path;

        }

        function activeAttributes(url) {

            return isActive(url)
                ? 'aria-current="page"'
                : "";

        }

        /* ==========================================
           GENERATE NAVIGATION
           ========================================== */

        const primaryPages = [

            "Home",
            "Vibe Coding",
            "SEO & AEO",
            "Plugins",
            "WordPress Management",
            "Journal",
            "$100 Landing Pages",
            "About Me"

        ];

        const desktopLinks = PAGES
            .filter(page => primaryPages.includes(page.name))
            .sort((a,b) =>
                primaryPages.indexOf(a.name) -
                primaryPages.indexOf(b.name)
            )
            .map(page => `

                <a href="${page.url}"
                    class="rch-nav-link
                        ${isActive(page.url) ? "rch-active" : ""}"
                    ${activeAttributes(page.url)}>

                    ${page.name}

                </a>

            `).join("");

        const railNames = [

            "Home",
            "Vibe Coding",
            "SEO & AEO",
            "Plugins",
            "WordPress Management",
            "Journal",
            "$100 Landing Pages",
            "About Me"

        ];

        const railLinks = railNames.map(name => {

            const page = PAGES.find(p => p.name === name);

            return `

                <a href="${page.url}"
                    class="rch-rail-link
                        ${isActive(page.url) ? "rch-active" : ""}"
                    aria-label="${page.name}"
                    ${activeAttributes(page.url)}>

                    ${icon(page.icon)}

                    <span class="rch-rail-tooltip"
                        aria-hidden="true">

                        ${page.name}

                    </span>

                </a>

            `;

        }).join("");

        const categories = [

            "Explore",
            "Services",
            "Projects",
            "Connect"

        ];

        const megaMenu = categories.filter(category => PAGES.some(page => page.category === category)).map(category => `

            <section class="rch-category">

                <h3 class="rch-category-title">
                    ${category}
                </h3>

                <div class="rch-menu-grid">

                    ${PAGES
                        .filter(page => page.category === category)
                        .map(page => `

                        <a href="${page.url}"
                            class="rch-menu-card
                                ${isActive(page.url) ? "rch-active" : ""}"
                            ${activeAttributes(page.url)}>

                            <span class="rch-card-icon">
                                ${icon(page.icon)}
                            </span>

                            <span class="rch-card-copy">

                                <span class="rch-card-title">
                                    ${page.name}
                                </span>

                                <span class="rch-card-description"
                                    style="display:block">

                                    ${page.description}

                                </span>

                            </span>

                            <span class="rch-card-arrow">
                                ${icon("chevron")}
                            </span>

                        </a>

                    `).join("")}

                </div>

            </section>

        `).join("");

        /* ==========================================
           HTML
           ========================================== */

        const root = document.createElement("div");

        root.id = "rch-root";

        root.innerHTML = `

            <div class="rch-spacer"
                aria-hidden="true"></div>

            <header id="rch-header">

                <div class="rch-inner">

                    <a href="/"
                        class="rch-brand"
                        aria-label="Robbie Calvin homepage">

                        <div class="rch-logo">

                            <img
                                class="rch-logo-image"
                                src="/assets/images/robbie-calvin-cube-logo.png"
                                alt="Robbie Calvin"
                                width="43"
                                height="43">

                        </div>

                        <div>

                            <div class="rch-wordmark">
                                ROBBIE<span>CALVIN.</span>
                            </div>

                            <div class="rch-brand-caption">
                                INDEPENDENT CREATOR
                            </div>

                        </div>

                    </a>

                    <nav class="rch-desktop-nav"
                        aria-label="Main navigation">

                        ${desktopLinks}

                    </nav>

                    <div class="rch-controls">

                        <button type="button"
                            class="rch-icon-button"
                            id="rch-search-button"
                            aria-label="Search website"
                            aria-haspopup="dialog"
                            title="Search (Ctrl or Command + K)">

                            ${icon("search")}

                        </button>

                        <button type="button"
                            class="rch-menu-button"
                            id="rch-menu-button"
                            aria-label="Explore navigation"
                            aria-expanded="false"
                            aria-controls="rch-menu">

                            <span class="rch-menu-label">
                                Explore
                            </span>

                            ${icon("menu")}

                        </button>

                        <a href="${CONFIG.contactURL}"
                            class="rch-cta rch-header-cta
                                rch-magnetic">

                            Let's Talk

                            ${icon("arrow")}

                        </a>

                    </div>

                </div>

                ${CONFIG.scrollProgress ? `

                    <div class="rch-progress"
                        aria-hidden="true">

                        <div class="rch-progress-fill"
                            id="rch-progress-fill"></div>

                    </div>

                ` : ""}

            </header>

            ${CONFIG.desktopRail ? `

                <nav class="rch-rail"
                    aria-label="Quick navigation">

                    ${railLinks}

                    <div class="rch-rail-divider"></div>

                    <a href="${CONFIG.githubURL}"
                        class="rch-rail-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub">

                        ${icon("github")}

                        <span class="rch-rail-tooltip"
                            aria-hidden="true">

                            GitHub

                        </span>

                    </a>

                </nav>

            ` : ""}

            <div class="rch-overlay"
                id="rch-overlay"
                aria-hidden="true"
                hidden></div>

            <aside class="rch-menu"
                id="rch-menu"
                role="dialog"
                aria-modal="true"
                aria-labelledby="rch-menu-title"
                hidden>

                <div class="rch-menu-inner">

                    <div class="rch-menu-heading">

                        <div>

                            <div class="rch-eyebrow">
                                THE ROBBIE CALVIN ECOSYSTEM
                            </div>

                            <h2 class="rch-menu-title"
                                id="rch-menu-title">

                                Explore what's possible.

                            </h2>

                        </div>

                        <button type="button"
                            class="rch-icon-button"
                            id="rch-menu-close"
                            aria-label="Close navigation">

                            ${icon("close")}

                        </button>

                    </div>

                    <a href="/landingpages/"
                        class="rch-feature">

                        <div>

                            <div class="rch-eyebrow">
                                FEATURED SERVICE
                            </div>

                            <div class="rch-feature-title">
                                Your business. Online.
                            </div>

                            <div class="rch-feature-description">
                                Premium landing pages.
                                Without the premium price.
                            </div>

                        </div>

                        <div class="rch-feature-price">
                            $100
                        </div>

                    </a>

                    <nav aria-label="Complete site directory">

                        ${megaMenu}

                    </nav>

                    <div class="rch-menu-footer">

                        <div class="rch-menu-footer-copy">

                            <strong>
                                Have something ambitious in mind?
                            </strong>

                            Let's turn it into something real.

                        </div>

                        <a href="${CONFIG.contactURL}"
                            class="rch-cta">

                            Start a Conversation

                            ${icon("arrow")}

                        </a>

                    </div>

                </div>

            </aside>

            <section class="rch-command"
                id="rch-command"
                role="dialog"
                aria-modal="true"
                aria-label="Search website pages"
                hidden>

                <div class="rch-search-row">

                    ${icon("search")}

                    <input type="search"
                        class="rch-search-input"
                        id="rch-search-input"
                        placeholder="Search pages, projects, services..."
                        aria-label="Search pages"
                        autocomplete="off">

                    <button type="button"
                        class="rch-icon-button"
                        id="rch-search-close"
                        aria-label="Close search">

                        ${icon("close")}

                    </button>

                </div>

                <div class="rch-results"
                    id="rch-results"
                    aria-label="Search results"></div>

                <div class="rch-command-footer">

                    <span>
                        Explore the Robbie Calvin ecosystem
                    </span>

                    <div class="rch-keyboard-hints">

                        <span class="rch-key">↑</span>
                        <span class="rch-key">↓</span>

                        Navigate

                        <span class="rch-key">↵</span>

                        Open

                    </div>

                </div>

            </section>

        `;

        /* ==========================================
           MOUNT
           ========================================== */

        const mount = document.getElementById("rch-mount");

        if (mount) {

            mount.replaceChildren(root);

        } else {

            document.body.prepend(root);

        }

        const $ = selector => root.querySelector(selector);

        const $$ = selector =>
            [...root.querySelectorAll(selector)];

        const header = $("#rch-header");
        const menu = $("#rch-menu");
        const overlay = $("#rch-overlay");
        const command = $("#rch-command");
        const searchInput = $("#rch-search-input");
        const results = $("#rch-results");
        const menuButton = $("#rch-menu-button");

        const motion = matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const finePointer = matchMedia("(pointer:fine)");

        /* ==========================================
           WORDPRESS ADMIN BAR SUPPORT
           ========================================== */

        function updateOffset() {

            const adminBar =
                document.getElementById("wpadminbar");

            let offset = 0;

            if (adminBar) {

                const rect =
                    adminBar.getBoundingClientRect();

                offset = Math.max(0, rect.bottom);

            }

            root.style.setProperty(
                "--rch-offset",
                offset + "px"
            );

        }

        updateOffset();

        window.addEventListener("resize",updateOffset);

        /* ==========================================
           DYNAMIC PAGE PALETTES
           ========================================== */

        const palettes = {

            "solar-gold": ["#ffc857","255,200,87"],

            "platinum-lavender": ["#c4a5ff","196,165,255"],

            "crimson-ruby": ["#ff657d","255,101,125"],

            "rose-gold": ["#edb1a5","237,177,165"],

            "emerald-jade": ["#66e5b0","102,229,176"],

            "electric-sapphire": ["#6ab7ff","106,183,255"],

            "royal-amethyst": ["#a855f7","168,85,247"],

            "glacial-mint": ["#99f6e4","153,246,228"],

            "burnished-copper": ["#d49563","212,149,99"],

            "midnight-cobalt": ["#6366f1","99,102,241"],

            "magenta-rose": ["#f472b6","244,114,182"],

            "champagne-bronze": ["#d7b98e","215,185,142"],

            "arctic-titanium": ["#b8c7d9","184,199,217"],

            "golden-lime": ["#c5e86c","197,232,108"]

        };

        function applyPalette() {

            const paletteName =
                document.body.dataset.palette ||
                document.documentElement.dataset.palette;

            const palette = palettes[paletteName];

            root.style.setProperty(
                "--rch-accent",
                palette ? palette[0] : CONFIG.accent
            );

            root.style.setProperty(
                "--rch-rgb",
                palette ? palette[1] : CONFIG.accentRGB
            );

        }

        applyPalette();

        if ("MutationObserver" in window) {

            const paletteObserver =
                new MutationObserver(applyPalette);

            [document.body,document.documentElement]
                .forEach(element => {

                    paletteObserver.observe(element,{
                        attributes: true,
                        attributeFilter: ["data-palette"]
                    });

                });

        }

        /* ==========================================
           OVERLAY MANAGEMENT
           ========================================== */

        let activeDialog = null;
        let previousFocus = null;
        let previousOverflow = "";
        let closeTimer = null;
        let inertElements = [];

        function disableBackground() {

            let branch = root;

            while (branch && branch !== document.body) {

                const parent = branch.parentElement;

                if (!parent) break;

                [...parent.children].forEach(element => {

                    if (
                        element !== branch &&
                        !element.inert &&
                        !["SCRIPT","STYLE","LINK"].includes(
                            element.tagName
                        )
                    ) {

                        element.inert = true;
                        inertElements.push(element);

                    }

                });

                branch = parent;

            }

            [header,$(".rch-rail")].filter(Boolean)
                .forEach(element => {

                    if (!element.inert) {

                        element.inert = true;
                        inertElements.push(element);

                    }

                });

        }

        function restoreBackground() {

            inertElements.forEach(element => {
                element.inert = false;
            });

            inertElements = [];

        }

        function showDialog(dialog) {

            clearTimeout(closeTimer);

            if (!activeDialog) {

                previousFocus = document.activeElement;

                previousOverflow =
                    document.body.style.overflow;

                document.body.style.overflow = "hidden";

                disableBackground();

            }

            [menu,command].forEach(element => {

                element.classList.remove("rch-open");
                element.hidden = element !== dialog;

            });

            activeDialog = dialog;

            overlay.hidden = false;
            dialog.hidden = false;

            header.classList.remove("rch-hidden");

            menuButton.setAttribute(
                "aria-expanded",
                String(dialog === menu)
            );

            requestAnimationFrame(() => {

                if (activeDialog !== dialog) return;

                overlay.classList.add("rch-open");
                dialog.classList.add("rch-open");

                if (dialog === command) {

                    searchInput.focus();

                } else {

                    $("#rch-menu-close").focus();

                }

            });

        }

        function closeDialog() {

            if (!activeDialog) return;

            const closingDialog = activeDialog;

            activeDialog = null;

            closingDialog.classList.remove("rch-open");
            overlay.classList.remove("rch-open");

            menuButton.setAttribute(
                "aria-expanded","false"
            );

            document.body.style.overflow =
                previousOverflow;

            restoreBackground();

            if (previousFocus && previousFocus.isConnected) {
                previousFocus.focus();
            }

            closeTimer = setTimeout(() => {

                if (activeDialog) return;

                closingDialog.hidden = true;
                overlay.hidden = true;

            },motion.matches ? 0 : 500);

        }

        menuButton.addEventListener("click",() => {

            showDialog(menu);

        });

        $("#rch-menu-close")
            .addEventListener("click",closeDialog);

        $("#rch-search-close")
            .addEventListener("click",closeDialog);

        overlay.addEventListener("click",closeDialog);

        menu.addEventListener("click",event => {

            if (event.target.closest("a")) {
                closeDialog();
            }

        });

        /* ==========================================
           COMMAND PALETTE SEARCH
           ========================================== */

        let selectedIndex = 0;
        let filteredPages = [];

        function renderResults(query = "") {

            const terms = query.toLowerCase()
                .trim()
                .split(/\s+/)
                .filter(Boolean);

            filteredPages = PAGES.filter(page => {

                const haystack = [
                    page.name,
                    page.category,
                    page.description
                ].join(" ").toLowerCase();

                return terms.every(term =>
                    haystack.includes(term)
                );

            });

            selectedIndex = 0;

            if (!filteredPages.length) {

                results.innerHTML = `
                    <div class="rch-empty" role="status">
                        No matching pages found.
                    </div>
                `;

                return;

            }

            results.innerHTML = filteredPages
                .map((page,index) => `

                    <a href="${page.url}"
                        class="rch-result
                            ${index === 0 ? "rch-selected" : ""}"
                        data-index="${index}">

                        ${icon(page.icon)}

                        <span class="rch-result-name">
                            ${page.name}
                        </span>

                        <span class="rch-result-category">
                            ${page.category}
                        </span>

                        ${icon("chevron")}

                    </a>

                `).join("");

        }

        function updateSelection(scroll = true) {

            const items = $$(".rch-result");

            items.forEach((item,index) => {

                item.classList.toggle(
                    "rch-selected",
                    index === selectedIndex
                );

            });

            if (scroll && items[selectedIndex]) {

                items[selectedIndex].scrollIntoView({
                    block: "nearest"
                });

            }

        }

        function openSearch() {

            searchInput.value = "";

            renderResults();

            showDialog(command);

        }

        $("#rch-search-button")
            .addEventListener("click",openSearch);

        searchInput.addEventListener("input",() => {

            renderResults(searchInput.value);

        });

        results.addEventListener("pointerover",event => {

            const result =
                event.target.closest(".rch-result");

            if (!result) return;

            selectedIndex = Number(result.dataset.index);

            updateSelection(false);

        });

        results.addEventListener("click",event => {

            if (event.target.closest("a")) {
                closeDialog();
            }

        });

        /* ==========================================
           KEYBOARD SHORTCUTS & FOCUS TRAP
           ========================================== */

        document.addEventListener("keydown",event => {

            if (
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                if (activeDialog === command) {

                    closeDialog();

                } else {

                    openSearch();

                }

                return;

            }

            if (!activeDialog) return;

            if (event.key === "Escape") {

                event.preventDefault();

                closeDialog();

                return;

            }

            if (event.key === "Tab") {

                const focusable = [
                    ...activeDialog.querySelectorAll(
                        'a[href],button:not([disabled]),input:not([disabled])'
                    )
                ].filter(element =>
                    element.getClientRects().length > 0
                );

                if (!focusable.length) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (
                    event.shiftKey &&
                    (
                        document.activeElement === first ||
                        !activeDialog.contains(
                            document.activeElement
                        )
                    )
                ) {

                    event.preventDefault();
                    last.focus();

                } else if (
                    !event.shiftKey &&
                    (
                        document.activeElement === last ||
                        !activeDialog.contains(
                            document.activeElement
                        )
                    )
                ) {

                    event.preventDefault();
                    first.focus();

                }

            }

            if (
                activeDialog !== command ||
                document.activeElement !== searchInput ||
                !filteredPages.length
            ) return;

            if (event.key === "ArrowDown") {

                event.preventDefault();

                selectedIndex =
                    (selectedIndex + 1) %
                    filteredPages.length;

                updateSelection();

            }

            if (event.key === "ArrowUp") {

                event.preventDefault();

                selectedIndex =
                    (selectedIndex - 1 +
                        filteredPages.length) %
                    filteredPages.length;

                updateSelection();

            }

            if (event.key === "Enter") {

                event.preventDefault();

                const page = filteredPages[selectedIndex];

                if (page) {
                    location.href = page.url;
                }

            }

        });

        /* ==========================================
           SMART SCROLL HEADER
           ========================================== */

        let lastY = Math.max(0,window.scrollY);
        let scrollPending = false;

        function updateScroll() {

            scrollPending = false;

            const y = Math.max(0,window.scrollY);
            const delta = y - lastY;

            header.classList.toggle(
                "rch-scrolled",
                y > 30
            );

            if (
                CONFIG.hideOnScroll &&
                !motion.matches &&
                !activeDialog &&
                !header.contains(document.activeElement)
            ) {

                if (y < 100 || delta < -6) {

                    header.classList.remove("rch-hidden");

                } else if (delta > 6 && y > 180) {

                    header.classList.add("rch-hidden");

                }

            } else {

                header.classList.remove("rch-hidden");

            }

            if (Math.abs(delta) > 6) {
                lastY = y;
            }

            const progressFill = $("#rch-progress-fill");

            if (progressFill) {

                const maxScroll =
                    document.documentElement.scrollHeight -
                    window.innerHeight;

                const progress = maxScroll > 0
                    ? Math.min(1,y / maxScroll)
                    : 0;

                progressFill.style.transform =
                    "scaleX(" + progress + ")";

            }

            updateOffset();

        }

        window.addEventListener("scroll",() => {

            if (scrollPending) return;

            scrollPending = true;

            requestAnimationFrame(updateScroll);

        },{ passive:true });

        window.addEventListener("resize",updateScroll);

        updateScroll();

        /* ==========================================
           MAGNETIC CTA
           ========================================== */

        $$(".rch-magnetic").forEach(button => {

            button.addEventListener("pointermove",event => {

                if (motion.matches || !finePointer.matches) {
                    return;
                }

                const rect = button.getBoundingClientRect();

                const x = event.clientX -
                    rect.left - rect.width / 2;

                const y = event.clientY -
                    rect.top - rect.height / 2;

                button.style.transform =
                    "translate(" +
                    x * .1 + "px," +
                    y * .1 + "px)";

            });

            const reset = () => {
                button.style.transform = "";
            };

            button.addEventListener("pointerleave",reset);
            button.addEventListener("blur",reset);

        });

        motion.addEventListener("change",() => {

            header.classList.remove("rch-hidden");

            $$(".rch-magnetic").forEach(button => {
                button.style.transform = "";
            });

        });

        console.info(
            "[RobbieCalvin] Signature navigation initialized."
        );

    }

    /* ==========================================
       INITIALIZATION
       ========================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeHeader,
            { once:true }
        );

    } else {

        initializeHeader();

    }

})();


/* ===== JS: assets/js/robbie-footer.js ===== */
(() => {
    "use strict";

    function mountFooter() {

        if (document.getElementById("rcf-footer")) return;

        /* =========================================
           ROBBIECALVIN.COM
           GLOBAL SIGNATURE FOOTER
           ========================================= */

        const CONFIG = {
            accent: "#c4a5ff",
            accentRGB: "196,165,255",
            background: "#09080e",
            timezone: "America/Vancouver",
            particles: 75,
            mobileParticles: 30,
            connectionDistance: 115,
            github: "https://github.com/robbiecalvin",
            contact: "/intake/",
            portfolio: "/vibecoding/"
        };

        const script = document.currentScript;

        /* =========================================
           CSS — AUTOMATICALLY INJECTED
           ========================================= */

        const style = document.createElement("style");

        style.id = "rcf-global-styles";

        style.textContent = `

        #rcf-footer {
            --rcf-accent: ${CONFIG.accent};
            --rcf-rgb: ${CONFIG.accentRGB};
            --rcf-bg: ${CONFIG.background};
            --rcf-text: #f8f5ff;
            --rcf-muted: #aaa2b7;
            --rcf-border: rgba(var(--rcf-rgb), .14);
            --rcf-ease: cubic-bezier(.2,.8,.2,1);

            position: relative;
            isolation: isolate;
            overflow: hidden;
            width: 100%;
            background: var(--rcf-bg);
            color: var(--rcf-text);
            border-top: 1px solid var(--rcf-border);
            font-family: Inter, -apple-system,
                BlinkMacSystemFont, "Segoe UI", sans-serif;
            line-height: 1.6;
            text-align: left;
        }

        #rcf-footer *,
        #rcf-footer *::before,
        #rcf-footer *::after {
            box-sizing: border-box;
        }

        #rcf-footer a {
            color: inherit;
            text-decoration: none;
        }

        #rcf-footer button {
            font: inherit;
            cursor: pointer;
        }

        #rcf-footer a:focus-visible,
        #rcf-footer button:focus-visible {
            outline: 2px solid var(--rcf-accent);
            outline-offset: 5px;
        }

        #rcf-footer [hidden] {
            display: none !important;
        }

        #rcf-footer .rcf-container {
            position: relative;
            width: min(1400px, calc(100% - 100px));
            margin: auto;
        }

        /* BACKGROUND */

        #rcf-footer .rcf-background {
            position: absolute;
            inset: 0;
            z-index: -1;
            pointer-events: none;
            overflow: hidden;
        }

        #rcf-canvas {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
        }

        .rcf-grid {
            position: absolute;
            inset: 0;
            background-image:
                linear-gradient(
                    rgba(var(--rcf-rgb),.025) 1px,
                    transparent 1px
                ),
                linear-gradient(
                    90deg,
                    rgba(var(--rcf-rgb),.025) 1px,
                    transparent 1px
                );
            background-size: 65px 65px;
            mask-image: linear-gradient(
                black, transparent 85%
            );
        }

        .rcf-ambient {
            position: absolute;
            width: 650px;
            height: 650px;
            border-radius: 50%;
            background: var(--rcf-accent);
            filter: blur(150px);
            opacity: .09;
        }

        .rcf-ambient-one {
            top: -300px;
            right: -150px;
            animation: rcf-breathe 12s ease-in-out infinite;
        }

        .rcf-ambient-two {
            bottom: -350px;
            left: -200px;
        }

        .rcf-cursor-glow {
            position: absolute;
            inset: 0;
            background: radial-gradient(
                450px circle at
                var(--rcf-pointer-x,75%)
                var(--rcf-pointer-y,20%),
                rgba(var(--rcf-rgb),.075),
                transparent 80%
            );
        }

        .rcf-background-orbit {
            position: absolute;
            border: 1px solid rgba(var(--rcf-rgb),.06);
            border-radius: 50%;
            width: 850px;
            height: 850px;
            top: -300px;
            right: -200px;
        }

        .rcf-background-orbit:nth-of-type(2) {
            width: 1050px;
            height: 1050px;
            top: -400px;
            right: -300px;
        }

        @keyframes rcf-breathe {
            50% {
                transform: scale(1.15);
                opacity: .16;
            }
        }

        /* HERO */

        #rcf-footer .rcf-hero {
            display: grid;
            grid-template-columns: 1.4fr .6fr;
            align-items: center;
            gap: 50px;
            padding: 110px 0 90px;
            border-bottom: 1px solid var(--rcf-border);
        }

        .rcf-eyebrow {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 25px;
            color: var(--rcf-accent);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: .19em;
        }

        .rcf-dot {
            display: inline-block;
            flex-shrink: 0;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: var(--rcf-accent);
            box-shadow: 0 0 12px var(--rcf-accent);
            animation: rcf-pulse 2.5s ease-in-out infinite;
        }

        @keyframes rcf-pulse {
            50% { opacity: .35; }
        }

        #rcf-footer .rcf-headline {
            margin: 0 0 28px;
            color: var(--rcf-text);
            font-size: clamp(2.7rem,5.2vw,5.7rem);
            font-weight: 850;
            line-height: 1.04;
            letter-spacing: -.065em;
        }

        .rcf-gradient {
            background: linear-gradient(
                110deg,
                var(--rcf-accent),
                #ffffff,
                var(--rcf-accent)
            );
            background-size: 250% auto;
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: rcf-gradient-flow 10s linear infinite;
        }

        @keyframes rcf-gradient-flow {
            to { background-position: 250% center; }
        }

        #rcf-footer .rcf-description {
            max-width: 520px;
            margin: 0 0 32px;
            color: var(--rcf-muted);
            font-size: 1.05rem;
        }

        .rcf-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 14px;
        }

        #rcf-footer .rcf-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            min-height: 54px;
            padding: 15px 25px;
            border: 1px solid transparent;
            border-radius: 9px;
            background: var(--rcf-accent);
            color: #100c18;
            font-size: .88rem;
            font-weight: 750;
            box-shadow: 0 8px 30px rgba(var(--rcf-rgb),.15);
            transition: transform .25s var(--rcf-ease),
                box-shadow .3s, background .3s;
        }

        #rcf-footer .rcf-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 40px rgba(var(--rcf-rgb),.3);
        }

        #rcf-footer .rcf-button-outline {
            color: var(--rcf-text);
            background: rgba(255,255,255,.025);
            border-color: var(--rcf-border);
            box-shadow: none;
        }

        #rcf-footer .rcf-button-outline:hover {
            background: rgba(var(--rcf-rgb),.08);
            border-color: var(--rcf-accent);
        }

        .rcf-button svg {
            width: 17px;
            height: 17px;
            transition: transform .3s;
        }

        .rcf-button:hover svg {
            transform: translate(3px,-3px);
        }

        /* ANIMATED ORB */

        .rcf-orb-scene {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 330px;
            perspective: 1000px;
        }

        .rcf-orb {
            position: relative;
            width: min(280px,100%);
            aspect-ratio: 1;
            display: grid;
            place-items: center;
            transform-style: preserve-3d;
        }

        .rcf-orb-core {
            position: absolute;
            inset: 17%;
            border-radius: 50%;
            background: radial-gradient(
                circle at 30% 25%,
                #ffffff,
                var(--rcf-accent) 20%,
                #34224e 55%,
                #100b1a 85%
            );
            box-shadow:
                0 0 70px rgba(var(--rcf-rgb),.25),
                inset -15px -15px 45px #08040f80;
            animation: rcf-orb-breathe 6s ease-in-out infinite;
        }

        @keyframes rcf-orb-breathe {
            50% {
                transform: scale(1.06);
                box-shadow:
                    0 0 100px rgba(var(--rcf-rgb),.4),
                    inset -15px -15px 45px #08040f80;
            }
        }

        .rcf-orb-ring {
            position: absolute;
            inset: 2%;
            border: 1px solid rgba(var(--rcf-rgb),.35);
            border-radius: 50%;
        }

        .rcf-orb-ring::after {
            content: "";
            position: absolute;
            top: 0;
            left: 50%;
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow: 0 0 15px var(--rcf-accent);
        }

        .rcf-ring-one {
            animation: rcf-spin-one 14s linear infinite;
        }

        .rcf-ring-two {
            inset: -5%;
            animation: rcf-spin-two 19s linear infinite;
        }

        .rcf-ring-three {
            inset: -12%;
            opacity: .6;
            animation: rcf-spin-three 24s linear infinite;
        }

        @keyframes rcf-spin-one {
            from {
                transform: rotateX(65deg) rotateZ(0deg);
            }
            to {
                transform: rotateX(65deg) rotateZ(360deg);
            }
        }

        @keyframes rcf-spin-two {
            from {
                transform: rotateY(65deg) rotateZ(0deg);
            }
            to {
                transform: rotateY(65deg) rotateZ(-360deg);
            }
        }

        @keyframes rcf-spin-three {
            from {
                transform: rotateX(35deg)
                    rotateY(45deg) rotateZ(0deg);
            }
            to {
                transform: rotateX(35deg)
                    rotateY(45deg) rotateZ(360deg);
            }
        }

        .rcf-orb-logo {
            position: relative;
            z-index: 2;
            font-size: 4rem;
            font-weight: 950;
            letter-spacing: -.12em;
            color: #ffffff;
            text-shadow: 0 0 30px #ffffff50;
        }

        .rcf-orb-logo span {
            color: var(--rcf-accent);
        }

        .rcf-orb-caption {
            margin-top: 30px;
            color: var(--rcf-muted);
            font-size: 8px;
            letter-spacing: .25em;
        }

        /* NAVIGATION */

        #rcf-footer .rcf-navigation {
            display: grid;
            grid-template-columns: 1.6fr repeat(4,1fr);
            gap: 35px;
            padding: 65px 0;
            border-bottom: 1px solid var(--rcf-border);
        }

        #rcf-footer .rcf-brand {
            display: inline-block;
            margin-bottom: 20px;
            font-size: 1.25rem;
            font-weight: 900;
            letter-spacing: -.07em;
        }

        .rcf-brand span {
            color: var(--rcf-accent);
        }

        #rcf-footer .rcf-identity p {
            max-width: 260px;
            margin: 0 0 14px;
            color: var(--rcf-muted);
            font-size: .84rem;
            line-height: 1.8;
        }

        .rcf-location {
            display: flex;
            align-items: center;
            gap: 9px;
            margin-top: 22px;
            color: var(--rcf-muted);
            font-size: .74rem;
        }

        .rcf-location svg {
            width: 15px;
            height: 15px;
            color: var(--rcf-accent);
        }

        .rcf-local-time {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 11px;
            margin-top: 15px;
            border: 1px solid var(--rcf-border);
            border-radius: 6px;
            background: rgba(var(--rcf-rgb),.025);
            color: var(--rcf-muted);
            font-size: 9px;
            letter-spacing: .07em;
        }

        #rcf-clock {
            color: var(--rcf-accent);
            font-weight: 700;
            font-variant-numeric: tabular-nums;
        }

        #rcf-footer .rcf-nav-group h3 {
            margin: 0 0 22px;
        }

        #rcf-footer .rcf-nav-toggle {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            padding: 0;
            border: 0;
            background: none;
            color: var(--rcf-text);
            font-size: .78rem;
            font-weight: 750;
            letter-spacing: .12em;
            text-transform: uppercase;
            text-align: left;
            cursor: default;
        }

        .rcf-toggle-icon {
            display: none;
        }

        #rcf-footer .rcf-nav-links {
            display: flex;
            flex-direction: column;
            gap: 13px;
            list-style: none;
            margin: 0;
            padding: 0;
        }

        #rcf-footer .rcf-nav-links li {
            margin: 0;
            padding: 0;
        }

        #rcf-footer .rcf-nav-links a {
            display: inline-flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 7px;
            color: var(--rcf-muted);
            font-size: .82rem;
            transition: color .25s, transform .25s;
        }

        #rcf-footer .rcf-nav-links a:hover {
            color: var(--rcf-accent);
            transform: translateX(4px);
        }

        #rcf-footer .rcf-featured-link {
            color: var(--rcf-accent);
        }

        .rcf-link-tag {
            padding: 3px 5px;
            border: 1px solid var(--rcf-border);
            border-radius: 4px;
            background: rgba(var(--rcf-rgb),.07);
            font-size: 7px;
            font-weight: 650;
            letter-spacing: .07em;
        }

        /* CONNECTION STRIP */

        .rcf-connect-strip {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 25px;
            padding: 32px 0;
            border-bottom: 1px solid var(--rcf-border);
        }

        .rcf-connect-message {
            display: flex;
            align-items: center;
            gap: 17px;
        }

        .rcf-connect-icon {
            display: grid;
            place-items: center;
            flex-shrink: 0;
            width: 50px;
            height: 50px;
            border-radius: 12px;
            border: 1px solid var(--rcf-border);
            background: rgba(var(--rcf-rgb),.05);
            color: var(--rcf-accent);
        }

        .rcf-connect-icon svg {
            width: 24px;
            height: 24px;
        }

        .rcf-connect-message strong {
            font-size: .9rem;
            font-weight: 650;
        }

        #rcf-footer .rcf-connect-message p {
            margin: 4px 0 0;
            color: var(--rcf-muted);
            font-size: .78rem;
        }

        .rcf-socials {
            display: flex;
            gap: 10px;
        }

        #rcf-footer .rcf-social {
            position: relative;
            display: grid;
            place-items: center;
            width: 44px;
            height: 44px;
            border: 1px solid var(--rcf-border);
            border-radius: 10px;
            background: rgba(255,255,255,.025);
            color: var(--rcf-muted);
            transition: color .25s, background .25s,
                transform .3s, border-color .25s;
        }

        .rcf-social svg {
            width: 19px;
            height: 19px;
        }

        #rcf-footer .rcf-social:hover {
            color: var(--rcf-accent);
            background: rgba(var(--rcf-rgb),.08);
            border-color: var(--rcf-accent);
            transform: translateY(-5px);
        }

        .rcf-social::after {
            content: attr(data-tooltip);
            position: absolute;
            bottom: calc(100% + 10px);
            left: 50%;
            padding: 5px 9px;
            border: 1px solid var(--rcf-border);
            border-radius: 5px;
            background: #1b1527;
            color: var(--rcf-text);
            font-size: 10px;
            white-space: nowrap;
            opacity: 0;
            pointer-events: none;
            transform: translate(-50%,5px);
            transition: opacity .2s, transform .2s;
        }

        .rcf-social:hover::after,
        .rcf-social:focus-visible::after {
            opacity: 1;
            transform: translate(-50%,0);
        }

        /* OVERSIZED SIGNATURE */

        .rcf-signature-section {
            padding-top: 42px;
            container-type: inline-size;
        }

        .rcf-signature-top {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            color: var(--rcf-muted);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: .18em;
        }

        .rcf-signature {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            width: 100%;
            margin-top: 20px;
            font-size: clamp(25px,10vw,170px);
            font-size: 11.5cqw;
            font-weight: 950;
            line-height: .95;
            letter-spacing: -.085em;
            white-space: nowrap;
            user-select: none;
        }

        .rcf-signature span {
            display: inline-block;
            background: linear-gradient(
                180deg,
                rgba(var(--rcf-rgb),.6),
                rgba(var(--rcf-rgb),.04)
            );
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            transition: transform .5s var(--rcf-ease),
                filter .4s;
        }

        .rcf-signature span:hover {
            transform: translateY(-9px);
            filter: brightness(2.4);
        }

        .rcf-signature span:last-child {
            background: linear-gradient(
                180deg,#ffffff,var(--rcf-accent)
            );
            background-clip: text;
            -webkit-background-clip: text;
        }

        .rcf-signature-line {
            height: 1px;
            margin-top: 22px;
            background: linear-gradient(
                90deg,transparent,
                var(--rcf-accent),transparent
            );
            opacity: .35;
        }

        /* BOTTOM BAR */

        .rcf-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 22px;
            padding: 25px 0 30px;
            color: var(--rcf-muted);
            font-size: .72rem;
        }

        .rcf-legal {
            display: flex;
            gap: 20px;
        }

        #rcf-footer .rcf-legal a:hover {
            color: var(--rcf-accent);
        }

        .rcf-built {
            display: flex;
            align-items: center;
            gap: 9px;
        }

        #rcf-footer .rcf-back-top {
            position: relative;
            display: grid;
            place-items: center;
            flex-shrink: 0;
            width: 48px;
            height: 48px;
            padding: 0;
            border: 0;
            border-radius: 50%;
            background: rgba(var(--rcf-rgb),.045);
            color: var(--rcf-accent);
            transition: background .3s, transform .3s;
        }

        #rcf-footer .rcf-back-top:hover {
            background: rgba(var(--rcf-rgb),.12);
            transform: translateY(-4px);
        }

        .rcf-progress-ring {
            position: absolute;
            inset: 0;
            width: 48px;
            height: 48px;
            transform: rotate(-90deg);
            fill: none;
            stroke-width: 1.5;
        }

        .rcf-ring-track {
            stroke: var(--rcf-border);
        }

        #rcf-scroll-ring {
            stroke: var(--rcf-accent);
            stroke-dasharray: 131.95;
            stroke-dashoffset: 131.95;
            stroke-linecap: round;
        }

        .rcf-arrow-up {
            width: 19px;
            height: 19px;
        }

        /* REVEAL ANIMATIONS */

        #rcf-footer.rcf-js .rcf-reveal {
            opacity: 0;
            transform: translateY(28px);
            transition: opacity .85s var(--rcf-ease),
                transform .85s var(--rcf-ease);
        }

        #rcf-footer.rcf-js .rcf-reveal.rcf-visible,
        #rcf-footer.rcf-js .rcf-reveal:focus-within {
            opacity: 1;
            transform: none;
        }

        /* TABLET */

        @media (max-width:1100px) {

            #rcf-footer .rcf-container {
                width: calc(100% - 64px);
            }

            #rcf-footer .rcf-navigation {
                grid-template-columns: repeat(4,1fr);
                gap: 30px;
            }

            .rcf-identity {
                grid-column: 1 / -1;
                padding-bottom: 25px;
                border-bottom: 1px solid var(--rcf-border);
            }

            #rcf-footer .rcf-identity p {
                max-width: 450px;
            }

            #rcf-footer .rcf-hero {
                grid-template-columns: 1.5fr .5fr;
                gap: 30px;
            }

            .rcf-orb-logo {
                font-size: 3rem;
            }

            .rcf-bottom {
                flex-wrap: wrap;
            }
        }

        /* MOBILE */

        @media (max-width:700px) {

            #rcf-footer .rcf-container {
                width: calc(100% - 36px);
            }

            #rcf-footer .rcf-hero {
                grid-template-columns: 1fr;
                gap: 20px;
                padding: 65px 0 40px;
            }

            #rcf-footer .rcf-headline {
                font-size: clamp(2.3rem,9vw,4rem);
            }

            .rcf-eyebrow {
                font-size: 8px;
                letter-spacing: .12em;
            }

            #rcf-footer .rcf-description {
                font-size: .92rem;
            }

            .rcf-actions {
                flex-direction: column;
            }

            #rcf-footer .rcf-button {
                width: 100%;
            }

            .rcf-orb-scene {
                min-height: 230px;
            }

            .rcf-orb {
                width: 170px;
            }

            .rcf-orb-logo {
                font-size: 2.7rem;
            }

            .rcf-orb-caption {
                font-size: 7px;
            }

            #rcf-footer .rcf-navigation {
                grid-template-columns: 1fr;
                gap: 0;
                padding: 35px 0 10px;
            }

            .rcf-identity {
                padding-bottom: 30px;
                margin-bottom: 10px;
            }

            .rcf-nav-group {
                border-bottom: 1px solid var(--rcf-border);
            }

            .rcf-nav-group:last-child {
                border-bottom: 0;
            }

            #rcf-footer .rcf-nav-group h3 {
                margin: 0;
            }

            #rcf-footer .rcf-nav-toggle {
                padding: 20px 0;
                cursor: pointer;
            }

            .rcf-toggle-icon {
                display: inline-block;
                color: var(--rcf-accent);
                font-size: 1.25rem;
                transition: transform .3s;
            }

            .rcf-nav-toggle[aria-expanded="true"]
            .rcf-toggle-icon {
                transform: rotate(45deg);
            }

            #rcf-footer .rcf-nav-links {
                padding-bottom: 22px;
                gap: 15px;
            }

            .rcf-connect-strip {
                flex-direction: column;
                align-items: flex-start;
                gap: 22px;
            }

            .rcf-connect-message {
                gap: 12px;
            }

            .rcf-signature-section {
                padding-top: 30px;
            }

            .rcf-signature-top {
                font-size: 6px;
                letter-spacing: .1em;
            }

            .rcf-bottom {
                display: grid;
                grid-template-columns: 1fr auto;
                gap: 18px;
                font-size: .67rem;
            }

            .rcf-copyright,
            .rcf-legal,
            .rcf-built {
                grid-column: 1;
            }

            #rcf-footer .rcf-back-top {
                grid-column: 2;
                grid-row: 1 / 4;
            }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion:reduce) {

            #rcf-footer *,
            #rcf-footer *::before,
            #rcf-footer *::after {
                animation: none !important;
                transition: none !important;
            }

            #rcf-footer.rcf-js .rcf-reveal {
                opacity: 1;
                transform: none;
            }

            #rcf-footer .rcf-button:hover,
            #rcf-footer .rcf-social:hover,
            #rcf-footer .rcf-signature span:hover {
                transform: none;
            }
        }

        `;

        if (!document.getElementById(style.id)) {
            document.head.appendChild(style);
        }

        /* =========================================
           SVG ICON LIBRARY
           ========================================= */

        const icon = (paths, className = "") => `
            <svg viewBox="0 0 24 24"
                class="${className}"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true">
                ${paths}
            </svg>
        `;

        const icons = {
            arrow: icon(
                '<path d="M5 19 19 5M5 5h14v14"/>'
            ),

            up: icon(
                '<path d="M12 19V5M5 12l7-7 7 7"/>',
                "rcf-arrow-up"
            ),

            mail: icon(
                '<rect x="3" y="5" width="18" height="14" rx="3"/>' +
                '<path d="m3 7 9 6 9-6"/>'
            ),

            location: icon(
                '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/>' +
                '<circle cx="12" cy="10" r="2.5"/>'
            ),

            portfolio: icon(
                '<rect x="3" y="7" width="18" height="14" rx="2"/>' +
                '<path d="M8 7V3h8v4M3 13h18"/>'
            ),

            github: icon(
                '<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.3A5.7 5.7 0 0 0 19.3 4 5.3 5.3 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 0 3.8.5 3.8.5A5.3 5.3 0 0 0 3.7 4 5.7 5.7 0 0 0 2.2 8c0 5.7 3.5 6.9 6.8 7.3A3.5 3.5 0 0 0 8 18v4"/>'
            )
        };

        /* =========================================
           NAVIGATION CONFIGURATION
           Edit all footer links here.
           ========================================= */

        const navigation = [
            {
                title: "Explore",
                links: [
                    ["Home", "/"],
                    ["Vibe Coding", "/vibecoding/"],
                    ["SEO & AEO", "/aeoseo/"],
                    ["Plugins", "/plugins/"],
                    ["WordPress Management", "/wpmanagement/"],
                    ["Journal", "/blog/"]
                ]
            },
            {
                title: "Services",
                links: [
                    ["$100 Landing Pages", "/landingpages/", true],
                    ["SEO & AEO", "/aeoseo/"],
                    ["WordPress Management", "/wpmanagement/"],
                    ["Plugins", "/plugins/"]
                ]
            },
            {
                title: "Projects",
                links: [
                    ["Vibe Coding", "/vibecoding/"],
                    ["SEO & AEO", "/aeoseo/"],
                    ["About Me", "/aboutme/"],
                    ["The Journal", "/blog/", true]
                ]
            },
            {
                title: "Connect",
                links: [
                    ["About Me", "/aboutme/"],
                    ["Start a Project", "/intake/"],
                    ["GitHub ↗", CONFIG.github],
                    ["Work With Me ↗", "/intake/"]
                ]
            }
        ];

        const navHTML = navigation.map((group, index) => `

            <div class="rcf-nav-group">

                <h3>
                    <button type="button"
                        class="rcf-nav-toggle"
                        aria-expanded="true"
                        aria-controls="rcf-nav-${index}">

                        ${group.title}

                        <span class="rcf-toggle-icon"
                            aria-hidden="true">+</span>

                    </button>
                </h3>

                <ul class="rcf-nav-links"
                    id="rcf-nav-${index}">

                    ${group.links.map(([label, url, featured]) => `

                        <li>
                            <a href="${url}"
                                ${featured ? 'class="rcf-featured-link"' : ''}
                                ${url.startsWith("https://") ?
                                    'target="_blank" rel="noopener noreferrer"' : ''}>

                                ${label}

                                ${label === "$100 Landing Pages" ?
                                    '<span class="rcf-link-tag">EXPLORE</span>' : ''}

                            </a>
                        </li>

                    `).join("")}

                </ul>

            </div>

        `).join("");

        /* =========================================
           HTML — AUTOMATICALLY GENERATED
           ========================================= */

        const footer = document.createElement("footer");

        footer.id = "rcf-footer";

        footer.innerHTML = `

            <div class="rcf-background" aria-hidden="true">

                <canvas id="rcf-canvas"></canvas>

                <div class="rcf-grid"></div>
                <div class="rcf-ambient rcf-ambient-one"></div>
                <div class="rcf-ambient rcf-ambient-two"></div>
                <div class="rcf-cursor-glow"></div>
                <div class="rcf-background-orbit"></div>
                <div class="rcf-background-orbit"></div>

            </div>

            <div class="rcf-container">

                <section class="rcf-hero">

                    <div class="rcf-reveal">

                        <div class="rcf-eyebrow">

                            <span class="rcf-dot"></span>

                            INDEPENDENT CREATOR.
                            LIMITLESS POSSIBILITIES.

                        </div>

                        <h2 class="rcf-headline">

                            The future isn't<br>
                            going to build itself.<br>

                            <span class="rcf-gradient">
                                Let's get to work.
                            </span>

                        </h2>

                        <p class="rcf-description">

                            Technology, creativity and ambition.
                            Built into extraordinary digital experiences.

                        </p>

                        <div class="rcf-actions">

                            <a href="${CONFIG.contact}"
                                class="rcf-button rcf-magnetic">

                                Start a Conversation

                                ${icons.arrow}

                            </a>

                            <a href="${CONFIG.portfolio}"
                                class="rcf-button rcf-button-outline">

                                Explore My Work

                                <span aria-hidden="true">→</span>

                            </a>

                        </div>

                    </div>

                    <div class="rcf-orb-scene rcf-reveal"
                        aria-hidden="true">

                        <div class="rcf-orb">

                            <div class="rcf-orb-core"></div>

                            <div class="rcf-orb-ring rcf-ring-one"></div>
                            <div class="rcf-orb-ring rcf-ring-two"></div>
                            <div class="rcf-orb-ring rcf-ring-three"></div>

                            <div class="rcf-orb-logo">
                                RC<span>.</span>
                            </div>

                        </div>

                        <div class="rcf-orb-caption">
                            IMAGINATION WITHOUT LIMITS
                        </div>

                    </div>

                </section>

                <nav class="rcf-navigation rcf-reveal"
                    aria-label="Footer navigation">

                    <div class="rcf-identity">

                        <a href="/" class="rcf-brand">
                            ROBBIE<span>CALVIN.</span>
                        </a>

                        <p>
                            Independent developer, digital creator
                            and technology enthusiast.
                        </p>

                        <p>
                            Building ambitious ideas into
                            meaningful digital experiences.
                        </p>

                        <div class="rcf-location">

                            ${icons.location}

                            Vancouver, British Columbia

                        </div>

                        <div class="rcf-local-time">

                            <span class="rcf-dot"></span>

                            <span>LOCAL TIME</span>

                            <time id="rcf-clock">--:--</time>

                        </div>

                    </div>

                    ${navHTML}

                </nav>

                <section class="rcf-connect-strip rcf-reveal">

                    <div class="rcf-connect-message">

                        <span class="rcf-connect-icon">

                            ${icons.mail}

                        </span>

                        <div>

                            <strong>
                                Have something ambitious in mind?
                            </strong>

                            <p>
                                Good. That's where the interesting work begins.
                            </p>

                        </div>

                    </div>

                    <div class="rcf-socials">

                        <a href="${CONFIG.github}"
                            class="rcf-social"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            data-tooltip="GitHub">

                            ${icons.github}

                        </a>

                        <a href="${CONFIG.contact}"
                            class="rcf-social"
                            aria-label="Contact Robbie"
                            data-tooltip="Contact">

                            ${icons.mail}

                        </a>

                        <a href="${CONFIG.portfolio}"
                            class="rcf-social"
                            aria-label="Explore portfolio"
                            data-tooltip="Portfolio">

                            ${icons.portfolio}

                        </a>

                    </div>

                </section>

                <div class="rcf-signature-section rcf-reveal">

                    <div class="rcf-signature-top">

                        <span>INDEPENDENT BY DESIGN.</span>
                        <span>EXTRAORDINARY BY INTENTION.</span>

                    </div>

                    <div class="rcf-signature"
                        role="img"
                        aria-label="Robbie Calvin">

                        ${[..."ROBBIECALVIN."].map(letter =>
                            `<span aria-hidden="true">${letter}</span>`
                        ).join("")}

                    </div>

                    <div class="rcf-signature-line"></div>

                </div>

                <div class="rcf-bottom">

                    <div class="rcf-copyright">

                        © ${new Date().getFullYear()} Robbie Calvin.
                        All rights reserved.

                    </div>

                    <div class="rcf-legal">

                        <a href="/intake/">Start a Project</a>

                    </div>

                    <div class="rcf-built">

                        Designed & built in Vancouver

                        <span class="rcf-dot"></span>

                    </div>

                    <button type="button"
                        class="rcf-back-top"
                        id="rcf-back-top"
                        aria-label="Back to top">

                        <svg viewBox="0 0 48 48"
                            class="rcf-progress-ring"
                            aria-hidden="true">

                            <circle cx="24" cy="24" r="21"
                                class="rcf-ring-track"/>

                            <circle cx="24" cy="24" r="21"
                                id="rcf-scroll-ring"/>

                        </svg>

                        ${icons.up}

                    </button>

                </div>

            </div>

        `;

        /* =========================================
           MOUNT FOOTER
           ========================================= */

        const mount = document.getElementById("rcf-mount");

        if (mount) {
            mount.replaceChildren(footer);
        } else if (
            script &&
            script.parentElement &&
            script.parentElement !== document.head
        ) {
            script.before(footer);
        } else {
            document.body.appendChild(footer);
        }

        /* =========================================
           INTERACTION ENGINE
           ========================================= */

        const $ = selector => footer.querySelector(selector);

        const $$ = selector => [
            ...footer.querySelectorAll(selector)
        ];

        const motion = matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const mobile = matchMedia("(max-width:700px)");

        const finePointer = matchMedia("(pointer:fine)");

        /* LIVE VANCOUVER CLOCK */

        const clock = $("#rcf-clock");

        const formatter = new Intl.DateTimeFormat("en-CA", {
            timeZone: CONFIG.timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

        function updateClock() {

            const now = new Date();

            clock.textContent = formatter.format(now);

            clock.dateTime = now.toISOString();

        }

        let clockTimer;

        function syncClock() {

            clearInterval(clockTimer);

            if (!document.hidden) {

                updateClock();

                clockTimer = setInterval(updateClock, 15000);

            }

        }

        syncClock();

        /* CURSOR LIGHTING */

        const pointer = {
            x: -1000,
            y: -1000
        };

        let pointerFrame = null;

        footer.addEventListener("pointermove", event => {

            if (motion.matches || !finePointer.matches) return;

            const rect = footer.getBoundingClientRect();

            pointer.x = event.clientX - rect.left;
            pointer.y = event.clientY - rect.top;

            if (pointerFrame !== null) return;

            pointerFrame = requestAnimationFrame(() => {

                footer.style.setProperty(
                    "--rcf-pointer-x",
                    pointer.x + "px"
                );

                footer.style.setProperty(
                    "--rcf-pointer-y",
                    pointer.y + "px"
                );

                pointerFrame = null;

            });

        });

        footer.addEventListener("pointerleave", () => {

            pointer.x = -1000;
            pointer.y = -1000;

            footer.style.removeProperty("--rcf-pointer-x");
            footer.style.removeProperty("--rcf-pointer-y");

        });

        /* CONSTELLATION PARTICLES */

        const canvas = $("#rcf-canvas");

        const ctx = canvas.getContext("2d");

        let width = 0;
        let height = 0;
        let particles = [];
        let frame = null;
        let visible = false;
        let lastTime = 0;

        function createParticle() {

            return {
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 1.3 + .35,
                vx: (Math.random() - .5) * .22,
                vy: (Math.random() - .5) * .22,
                opacity: Math.random() * .45 + .1,
                phase: Math.random() * Math.PI * 2
            };

        }

        function resizeCanvas() {

            if (!ctx) return;

            width = footer.clientWidth;
            height = footer.clientHeight;

            if (!width || !height) return;

            const dpr = Math.min(
                devicePixelRatio || 1,
                2,
                Math.sqrt(4000000 / (width * height))
            );

            canvas.width = Math.max(1, Math.round(width * dpr));
            canvas.height = Math.max(1, Math.round(height * dpr));

            ctx.setTransform(dpr,0,0,dpr,0,0);

            particles = Array.from({
                length: mobile.matches ?
                    CONFIG.mobileParticles : CONFIG.particles
            }, createParticle);

            drawParticles(0,false);

        }

        function drawParticles(time, animate) {

            if (!ctx) return;

            ctx.clearRect(0,0,width,height);

            const rgb = getComputedStyle(footer)
                .getPropertyValue("--rcf-rgb").trim();

            particles.forEach(p => {

                if (animate) {

                    p.x += p.vx;
                    p.y += p.vy;

                    if (p.x < 0) p.x = width;
                    if (p.x > width) p.x = 0;
                    if (p.y < 0) p.y = height;
                    if (p.y > height) p.y = 0;

                    const dx = p.x - pointer.x;
                    const dy = p.y - pointer.y;

                    const distance = Math.hypot(dx,dy);

                    if (distance < 100 && distance > 1) {

                        const force = (100 - distance) / 100;

                        p.x += dx / distance * force * .55;
                        p.y += dy / distance * force * .55;

                    }

                }

                const twinkle = animate ?
                    .75 + Math.sin(time * .0015 + p.phase) * .25 :
                    .85;

                ctx.beginPath();

                ctx.arc(p.x,p.y,p.r,0,Math.PI * 2);

                ctx.fillStyle =
                    "rgba(" + rgb + "," +
                    (p.opacity * twinkle) + ")";

                ctx.fill();

            });

            for (let i = 0; i < particles.length; i++) {

                for (let j = i + 1; j < particles.length; j++) {

                    const a = particles[i];
                    const b = particles[j];

                    const distance = Math.hypot(
                        a.x - b.x,
                        a.y - b.y
                    );

                    if (distance >= CONFIG.connectionDistance) {
                        continue;
                    }

                    const opacity =
                        (1 - distance / CONFIG.connectionDistance) * .09;

                    ctx.beginPath();
                    ctx.moveTo(a.x,a.y);
                    ctx.lineTo(b.x,b.y);

                    ctx.strokeStyle =
                        "rgba(" + rgb + "," + opacity + ")";

                    ctx.lineWidth = .6;

                    ctx.stroke();

                }

            }

        }

        function animate(time) {

            frame = null;

            if (!visible || document.hidden || motion.matches) {
                return;
            }

            if (time - lastTime >= 32) {

                drawParticles(time,true);

                lastTime = time;

            }

            frame = requestAnimationFrame(animate);

        }

        function syncAnimation() {

            if (frame !== null) {

                cancelAnimationFrame(frame);

                frame = null;

            }

            if (!ctx) return;

            if (motion.matches) {

                drawParticles(0,false);

            } else if (visible && !document.hidden) {

                lastTime = 0;

                frame = requestAnimationFrame(animate);

            }

        }

        resizeCanvas();

        if ("ResizeObserver" in window) {

            new ResizeObserver(resizeCanvas).observe(footer);

        } else {

            window.addEventListener("resize",resizeCanvas);

        }

        if ("IntersectionObserver" in window) {

            new IntersectionObserver(entries => {

                visible = entries[0].isIntersecting;

                syncAnimation();

            }).observe(footer);

        } else {

            visible = true;

            syncAnimation();

        }

        /* MAGNETIC BUTTONS */

        $$(".rcf-magnetic").forEach(button => {

            button.addEventListener("pointermove",event => {

                if (motion.matches || !finePointer.matches) return;

                const rect = button.getBoundingClientRect();

                const x = event.clientX -
                    rect.left - rect.width / 2;

                const y = event.clientY -
                    rect.top - rect.height / 2;

                button.style.transform =
                    "translate(" + x * .12 + "px," +
                    y * .12 + "px)";

            });

            const reset = () => {
                button.style.transform = "";
            };

            button.addEventListener("pointerleave",reset);
            button.addEventListener("blur",reset);

        });

        /* SCROLL REVEAL */

        const reveals = $$(".rcf-reveal");

        if ("IntersectionObserver" in window && !motion.matches) {

            const observer = new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("rcf-visible");

                    observer.unobserve(entry.target);

                });

            }, {
                threshold: .05
            });

            footer.classList.add("rcf-js");

            reveals.forEach(element => observer.observe(element));

        }

        /* MOBILE ACCORDIONS */

        const toggles = $$(".rcf-nav-toggle");

        function setExpanded(button,expanded) {

            const panel = document.getElementById(
                button.getAttribute("aria-controls")
            );

            if (!panel || !footer.contains(panel)) return;

            button.setAttribute(
                "aria-expanded",
                String(expanded)
            );

            panel.hidden = !expanded;

        }

        function syncNavigation() {

            toggles.forEach(button => {

                setExpanded(button,!mobile.matches);

                button.disabled = !mobile.matches;

            });

        }

        toggles.forEach(button => {

            button.addEventListener("click",() => {

                if (!mobile.matches) return;

                setExpanded(
                    button,
                    button.getAttribute("aria-expanded") !== "true"
                );

            });

        });

        mobile.addEventListener("change",syncNavigation);

        syncNavigation();

        /* BACK TO TOP AND SCROLL PROGRESS */

        const ring = $("#rcf-scroll-ring");

        const circumference = 2 * Math.PI * 21;

        let scrollPending = false;

        function updateProgress() {

            scrollPending = false;

            const maxScroll =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress = maxScroll > 0 ?
                Math.max(0,Math.min(1,window.scrollY / maxScroll)) :
                0;

            ring.style.strokeDasharray = circumference;

            ring.style.strokeDashoffset =
                circumference * (1 - progress);

        }

        function requestProgress() {

            if (scrollPending) return;

            scrollPending = true;

            requestAnimationFrame(updateProgress);

        }

        window.addEventListener(
            "scroll",requestProgress,{ passive:true }
        );

        window.addEventListener("resize",requestProgress);

        $("#rcf-back-top").addEventListener("click",() => {

            window.scrollTo({
                top: 0,
                behavior: motion.matches ? "auto" : "smooth"
            });

        });

        updateProgress();

        /* INTERACTIVE SIGNATURE LETTERS */

        const letters = $$(".rcf-signature span");

        letters.forEach((letter,index) => {

            letter.addEventListener("pointerenter",() => {

                if (motion.matches || !finePointer.matches) return;

                [
                    letters[index - 1],
                    letters[index + 1]
                ].filter(Boolean).forEach(neighbor => {

                    if (!neighbor.animate) return;

                    neighbor.animate([
                        {
                            transform: "translateY(0)",
                            filter: "brightness(1)"
                        },
                        {
                            transform: "translateY(-4px)",
                            filter: "brightness(1.6)"
                        },
                        {
                            transform: "translateY(0)",
                            filter: "brightness(1)"
                        }
                    ],{
                        duration: 500,
                        easing: "ease-out"
                    });

                });

            });

        });

        /* PERFORMANCE AND ACCESSIBILITY */

        document.addEventListener("visibilitychange",() => {

            syncClock();

            syncAnimation();

        });

        motion.addEventListener("change",() => {

            syncAnimation();

            if (motion.matches) {

                reveals.forEach(element => {

                    element.classList.add("rcf-visible");

                });

                $$(".rcf-magnetic").forEach(button => {

                    button.style.transform = "";

                });

            }

        });

        /* INITIALIZATION COMPLETE */

        console.info(
            "[RobbieCalvin] Signature footer initialized."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            mountFooter,
            { once:true }
        );

    } else {

        mountFooter();

    }

})();


/* ===== JS: script.js ===== */
const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("rc-theme");

if (savedTheme) {
  root.dataset.theme = savedTheme;
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.dataset.theme = "dark";
}

function updateThemeButton() {
  const darkMode = root.dataset.theme === "dark";

  if (themeButton) {
    themeButton.textContent = darkMode ? "☾" : "☼";
    themeButton.setAttribute(
      "aria-label",
      darkMode ? "Use light theme" : "Use dark theme"
    );
  }
}

updateThemeButton();

themeButton?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";

  root.dataset.theme = nextTheme;
  localStorage.setItem("rc-theme", nextTheme);
  updateThemeButton();
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

/* Scroll reveal animations */
const animatedElements = document.querySelectorAll(
  ".section-heading, .capability-grid article, .offer, .product-card, .price-grid article, .bundle, .service-card, .faq, .cta"
);

animatedElements.forEach((element) => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -40px"
  }
);

animatedElements.forEach((element) => {
  revealObserver.observe(element);
});

/* Slight dashboard movement while scrolling */
const dashboard = document.querySelector(".dashboard");

window.addEventListener(
  "scroll",
  () => {
    if (!dashboard || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const movement = Math.min(window.scrollY * 0.04, 18);
    dashboard.style.transform = `translateY(${movement}px) rotate(1.5deg)`;
  },
  { passive: true }
);

/* ===== JS: aboutme/script.js ===== */

(() => {

    "use strict";

    /* =============================================
       ROBBIECALVIN.COM
       ABOUT PAGE ENGINE
       ============================================= */

    const CONFIG = {

        contactEndpoint: "/wp-json/robbie/v1/contact",

        timezone: "America/Vancouver",

        particleCount: 65,

        particleConnectionDistance: 125,

        enableParticles: true,

        enablePortraitTilt: true,

        enableMagneticButtons: true

    };

    /* =============================================
       CAPABILITIES
       ============================================= */

    const SKILLS = [

        {
            category: "development",
            icon: "⌘",
            title: "Web Development",
            description:
                "HTML, CSS, JavaScript and responsive interactive websites."
        },

        {
            category: "development",
            icon: "▣",
            title: "Application Development",
            description:
                "Desktop, browser-based and mobile application projects."
        },

        {
            category: "development",
            icon: "Py",
            title: "Python",
            description:
                "Automation, application development and AI integrations."
        },

        {
            category: "development",
            icon: "W",
            title: "WordPress",
            description:
                "Website development, customization and plugin projects."
        },

        {
            category: "development",
            icon: "▤",
            title: "WooCommerce",
            description:
                "E-commerce workflows, integrations and management tools."
        },

        {
            category: "development",
            icon: "↔",
            title: "API Integration",
            description:
                "Connecting services, platforms and applications."
        },

        {
            category: "development",
            icon: "◇",
            title: "Git & GitHub",
            description:
                "Version control, repository management and development workflows."
        },

        {
            category: "development",
            icon: "☁",
            title: "Cloud Infrastructure",
            description:
                "Exploring deployment, networking and Cloudflare-based solutions."
        },

        {
            category: "ai",
            icon: "✦",
            title: "Artificial Intelligence",
            description:
                "AI-powered applications, tools and digital experiences."
        },

        {
            category: "ai",
            icon: "◎",
            title: "AI Agent Systems",
            description:
                "Agent coordination, tool integration and intelligent workflows."
        },

        {
            category: "ai",
            icon: "↻",
            title: "Intelligent Automation",
            description:
                "Reducing repetitive work through connected systems."
        },

        {
            category: "ai",
            icon: "⌗",
            title: "MCP & AI Tooling",
            description:
                "Exploring model context protocols, plugins and developer tools."
        },

        {
            category: "creative",
            icon: "◈",
            title: "UI / UX Design",
            description:
                "Distinctive visual identities and intuitive digital experiences."
        },

        {
            category: "creative",
            icon: "◉",
            title: "Interactive Design",
            description:
                "Animation, motion, visual effects and immersive interfaces."
        },

        {
            category: "creative",
            icon: "♫",
            title: "Creative Media",
            description:
                "Exploring music, digital art and creative storytelling."
        },

        {
            category: "creative",
            icon: "▧",
            title: "Game Development",
            description:
                "Interactive worlds, game concepts and experimental experiences."
        },

        {
            category: "business",
            icon: "↗",
            title: "Digital Entrepreneurship",
            description:
                "Developing products, services and new business concepts."
        },

        {
            category: "business",
            icon: "⌕",
            title: "SEO & Growth",
            description:
                "Search visibility, audience development and growth tools."
        },

        {
            category: "business",
            icon: "▥",
            title: "Product Strategy",
            description:
                "Turning opportunities into practical digital product concepts."
        },

        {
            category: "business",
            icon: "✉",
            title: "Marketing Automation",
            description:
                "Exploring connected workflows for business development and outreach."
        }

    ];

    /* =============================================
       PROJECT ECOSYSTEM
       ============================================= */

    const ECOSYSTEM = [

        {
            icon: "▣",
            title: "Applications",
            description: "Software, productivity and digital tools.",
            url: "../applications/"
        },

        {
            icon: "◎",
            title: "Websites",
            description: "Distinctive digital experiences.",
            url: "../websites/"
        },

        {
            icon: "⌘",
            title: "WordPress Plugins",
            description: "Tools and extensions for WordPress.",
            url: "../wordpress-plugins/"
        },

        {
            icon: "⚗",
            title: "The Lab",
            description: "Experiments, emerging ideas and innovation.",
            url: "../lab/"
        },

        {
            icon: "✦",
            title: "Creative",
            description: "Art, music and interactive experiences.",
            url: "../creative/"
        },

        {
            icon: "↗",
            title: "Professional Services",
            description: "Digital solutions for people and businesses.",
            url: "../services/"
        }

    ];

    /* =============================================
       SELECTED PROJECTS

       These are portfolio projects and concepts.
       No claim that every project is publicly released.
       ============================================= */

    const PROJECTS = [

        {
            name: "CodexMaster",
            symbol: "CM.",
            category: "AI DEVELOPER TOOLING",
            color: "#c4a5ff",
            glow: "rgba(139,92,246,.22)",
            description:
                "A developer toolkit exploring AI-assisted engineering workflows, reusable skills and development automation.",
            url: "https://github.com/robbiecalvin/codexmaster"
        },

        {
            name: "Myra",
            symbol: "M.",
            category: "INFRASTRUCTURE & TECHNOLOGY",
            color: "#8cecff",
            glow: "rgba(50,180,220,.2)",
            description:
                "A technology project exploring infrastructure management and connected digital systems.",
            url: "https://robbiecalvin.github.io/myra/"
            ,repo: "https://github.com/robbiecalvin/myra"
        },

        {
            name: "SpeechFlow",
            symbol: "SF.",
            category: "VOICE TECHNOLOGY",
            color: "#f1a9c4",
            glow: "rgba(220,80,150,.2)",
            description:
                "A digital product project focused on voice-driven technology and speech experiences.",
            url: "https://robbiecalvin.github.io/speechflow/"
            ,repo: "https://github.com/robbiecalvin/speechflow"
        },

        {
            name: "FobFather",
            symbol: "FF.",
            category: "DIGITAL BUSINESS",
            color: "#e6c48a",
            glow: "rgba(220,160,60,.2)",
            description:
                "A specialized business website and digital brand exploring a distinctive customer experience.",
            url: "https://fobfather.ca/"
        }

        ,{
            name: "Badehaus X",
            symbol: "BX.",
            category: "APPLICATION DEVELOPMENT",
            color: "#fb7185",
            glow: "rgba(251,113,133,.2)",
            description: "A full-stack application project focused on privacy, real-time communication, security, and community workflows.",
            url: "https://badehausx.com/",
            repo: "https://github.com/robbiecalvin/red-door"
        },
        {
            name: "Crystal Eye",
            symbol: "CE.",
            category: "TECHNOLOGY WEBSITE",
            color: "#c084fc",
            glow: "rgba(192,132,252,.2)",
            description: "A technology-focused website with a distinctive digital identity.",
            url: "https://robbiecalvin.github.io/crystaleye/"
            ,repo: "https://github.com/robbiecalvin/crystaleye"
        },
        {
            name: "TrustedCashLoans",
            symbol: "TC.",
            category: "FINANCIAL SERVICES WEBSITE",
            color: "#6ab7ff",
            glow: "rgba(106,183,255,.2)",
            description: "A financial services website project focused on clear information and accessible customer journeys.",
            url: "https://robbiecalvin.github.io/TrustedCashLoans/"
            ,repo: "https://github.com/robbiecalvin/TrustedCashLoans"
        },
        {
            name: "Typing School",
            symbol: "TS.",
            category: "EDUCATIONAL SOFTWARE",
            color: "#facc15",
            glow: "rgba(250,204,21,.2)",
            description: "An educational software project focused on developing typing skills through interactive experiences.",
            url: "https://robbiecalvin.github.io/typing-school/"
            ,repo: "https://github.com/robbiecalvin/typing-school"
        },
        {
            name: "Launchboard",
            symbol: "LB.",
            category: "PRODUCTIVITY SOFTWARE",
            color: "#fb923c",
            glow: "rgba(251,146,60,.2)",
            description: "An independent productivity software project exploring streamlined digital workflows.",
            url: "https://github.com/robbiecalvin/launchboard"
        },
        {
            name: "KIMIX",
            symbol: "KX.",
            category: "CREATIVE TECHNOLOGY",
            color: "#f472b6",
            glow: "rgba(244,114,182,.2)",
            description: "A digital audio and creative technology project exploring new creative workflows.",
            url: "https://robbiecalvin.github.io/KIMIX/"
            ,repo: "https://github.com/robbiecalvin/KIMIX"
        }

    ];

    /* =============================================
       PERSONAL PRINCIPLES
       ============================================= */

    const PRINCIPLES = [

        {
            icon: "◎",
            title: "Stay Curious",
            description:
                "Ask better questions. Explore unfamiliar ideas. Never assume the existing solution is the only solution."
        },

        {
            icon: "✦",
            title: "Think Differently",
            description:
                "Originality comes from exploring possibilities beyond established conventions."
        },

        {
            icon: "◇",
            title: "Design With Purpose",
            description:
                "Visual quality and functionality should complement one another, not compete."
        },

        {
            icon: "⌘",
            title: "Build, Don't Just Imagine",
            description:
                "An idea becomes meaningful when it is developed, tested and turned into something tangible."
        },

        {
            icon: "↻",
            title: "Never Stop Improving",
            description:
                "Every project is an opportunity to learn, refine and challenge previous assumptions."
        },

        {
            icon: "↗",
            title: "Create Real Value",
            description:
                "Technology should solve problems, create opportunities or make an experience meaningfully better."
        }

    ];

    const PROCESS = [

        {
            title: "Discover",
            description:
                "Understand the problem, opportunity or possibility."
        },

        {
            title: "Imagine",
            description:
                "Explore concepts, alternatives and creative directions."
        },

        {
            title: "Design",
            description:
                "Give the idea structure, identity and purpose."
        },

        {
            title: "Build",
            description:
                "Turn the concept into a functional experience."
        },

        {
            title: "Evolve",
            description:
                "Test, learn, refine and continue improving."
        }

    ];

    const INTERESTS = [

        {
            icon: "♫",
            title: "Music",
            description:
                "Sound, rhythm and creative expression."
        },

        {
            icon: "✦",
            title: "Digital Art",
            description:
                "Visual creativity and emerging media."
        },

        {
            icon: "◇",
            title: "Game Design",
            description:
                "Interactive worlds and immersive experiences."
        },

        {
            icon: "◎",
            title: "Emerging Technology",
            description:
                "Exploring what the future might make possible."
        }

    ];

    /* =============================================
       INITIALIZATION
       ============================================= */

    function initialize() {

        const root = document.getElementById("rc-about");

        if (!root || root.dataset.initialized) return;

        root.dataset.initialized = "true";

        const $ = selector => root.querySelector(selector);

        const $$ = selector =>
            [...root.querySelectorAll(selector)];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const finePointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        const escapeHTML = value =>
            String(value ?? "").replace(
                /[&<>"']/g,
                character => ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                })[character]
            );

        /* =============================================
           VANCOUVER CLOCK
           ============================================= */

        const clockFormatter = new Intl.DateTimeFormat(
            "en-CA",
            {
                timeZone: CONFIG.timezone,
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
                timeZoneName: "short"
            }
        );

        function updateClock() {

            $("#ab-local-time").textContent =
                clockFormatter.format(new Date());

        }

        updateClock();

        setInterval(() => {

            if (!document.hidden) updateClock();

        }, 15000);

        document.addEventListener(
            "visibilitychange",
            updateClock
        );

        /* =============================================
           CAPABILITY CARDS
           ============================================= */

        function cardHTML(item, className) {

            return `

                <article class="${className}">

                    <div class="ab-icon" aria-hidden="true">
                        ${escapeHTML(item.icon)}
                    </div>

                    <h3>${escapeHTML(item.title)}</h3>

                    <p>${escapeHTML(item.description)}</p>

                </article>

            `;

        }

        function renderSkills(filter = "all") {

            const items = filter === "all"

                ? SKILLS

                : SKILLS.filter(item =>
                    item.category === filter
                );

            $("#ab-skills-grid").innerHTML =
                items.map(item =>
                    cardHTML(item,"ab-skill-card")
                ).join("");

        }

        renderSkills();

        $$("[data-skill-filter]").forEach(button => {

            button.addEventListener("click", () => {

                $$("[data-skill-filter]").forEach(other => {

                    other.setAttribute(
                        "aria-pressed",
                        String(other === button)
                    );

                });

                renderSkills(button.dataset.skillFilter);

            });

        });

        /* =============================================
           ECOSYSTEM LINKS
           ============================================= */

        $("#ab-ecosystem-links").innerHTML =
            ECOSYSTEM.map(item => `

                <a href="${escapeHTML(item.url)}"
                   class="ab-ecosystem-link">

                    <div class="ab-icon" aria-hidden="true">
                        ${escapeHTML(item.icon)}
                    </div>

                    <div>

                        <strong>
                            ${escapeHTML(item.title)}
                        </strong>

                        <small>
                            ${escapeHTML(item.description)}
                        </small>

                    </div>

                    <span class="ab-ecosystem-arrow">
                        ↗
                    </span>

                </a>

            `).join("");

        /* =============================================
           PRINCIPLES AND INTERESTS
           ============================================= */

        $("#ab-principles").innerHTML =
            PRINCIPLES.map(item =>
                cardHTML(
                    item,
                    "ab-principle-card ab-reveal"
                )
            ).join("");

        $("#ab-interest-grid").innerHTML =
            INTERESTS.map(item =>
                cardHTML(
                    item,
                    "ab-interest-card ab-reveal"
                )
            ).join("");

        $("#ab-process-list").innerHTML =
            PROCESS.map((item,index) => `

                <article class="ab-process-step ab-reveal">

                    <div class="ab-process-number">
                        ${String(index + 1).padStart(2,"0")}
                    </div>

                    <h3>${escapeHTML(item.title)}</h3>

                    <p>${escapeHTML(item.description)}</p>

                </article>

            `).join("");

        /* =============================================
           PROJECT CAROUSEL
           ============================================= */

        const track = $("#ab-project-track");

        const previous = $("#ab-project-prev");

        const next = $("#ab-project-next");

        const dots = $("#ab-project-dots");

        track.innerHTML = PROJECTS.map(project => `

            <article class="ab-project-card"
                     style="
                        --project-color:${project.color};
                        --project-glow:${project.glow};
                     ">

                <div class="ab-project-art"
                     aria-hidden="true">

                    <strong>
                        ${escapeHTML(project.symbol)}
                    </strong>

                </div>

                <div class="ab-project-info">

                    <small>
                        ${escapeHTML(project.category)}
                    </small>

                    <h3>
                        ${escapeHTML(project.name)}
                    </h3>

                    <p>
                        ${escapeHTML(project.description)}
                    </p>

                    ${project.url ? `
                        <a class="ab-project-link"
                           href="${escapeHTML(project.url)}"
                           target="_blank"
                           rel="noopener noreferrer">
                            Explore project ↗
                        </a>
                    ` : ""}

                    ${project.repo ? `
                        <a class="ab-project-link ab-project-repo"
                           href="${escapeHTML(project.repo)}"
                           target="_blank"
                           rel="noopener noreferrer">
                            View source ↗
                        </a>
                    ` : ""}

                </div>

            </article>

        `).join("");

        let carouselIndex = 0;

        let carouselQueued = false;

        function getCarouselMetrics() {

            const cards = [
                ...track.querySelectorAll(".ab-project-card")
            ];

            if (!cards.length) {

                return {
                    step: 1,
                    maxScroll: 0,
                    maxIndex: 0
                };

            }

            const step = cards.length > 1

                ? cards[1].offsetLeft - cards[0].offsetLeft

                : cards[0].offsetWidth;

            const maxScroll = Math.max(
                0,
                track.scrollWidth - track.clientWidth
            );

            return {

                step: Math.max(1,step),

                maxScroll,

                maxIndex: Math.min(
                    cards.length - 1,
                    Math.ceil(maxScroll / Math.max(1,step))
                )

            };

        }

        function renderDots() {

            const { maxIndex } = getCarouselMetrics();

            dots.innerHTML = Array.from(
                { length: maxIndex + 1 },
                (_,index) => `

                    <button type="button"
                            data-project-index="${index}"
                            aria-label="Go to project position ${index + 1}"
                            aria-current="false">
                    </button>

                `
            ).join("");

        }

        function updateCarousel() {

            carouselQueued = false;

            const {
                step,
                maxScroll,
                maxIndex
            } = getCarouselMetrics();

            carouselIndex = Math.max(
                0,
                Math.min(
                    maxIndex,
                    Math.round(track.scrollLeft / step)
                )
            );

            if (track.scrollLeft >= maxScroll - 3) {

                carouselIndex = maxIndex;

            }

            previous.disabled = track.scrollLeft <= 3;

            next.disabled =
                track.scrollLeft >= maxScroll - 3;

            $("#ab-project-counter").textContent =

                String(carouselIndex + 1).padStart(2,"0") +

                " / " +

                String(maxIndex + 1).padStart(2,"0");

            [...dots.children].forEach((button,index) => {

                button.setAttribute(
                    "aria-current",
                    String(index === carouselIndex)
                );

            });

        }

        function goToProject(index) {

            const {
                step,
                maxScroll,
                maxIndex
            } = getCarouselMetrics();

            const target = Math.max(
                0,
                Math.min(maxIndex,index)
            );

            track.scrollTo({

                left: Math.min(maxScroll,target * step),

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth"

            });

        }

        previous.addEventListener(
            "click",
            () => goToProject(carouselIndex - 1)
        );

        next.addEventListener(
            "click",
            () => goToProject(carouselIndex + 1)
        );

        dots.addEventListener("click",event => {

            const button =
                event.target.closest("[data-project-index]");

            if (!button) return;

            goToProject(
                Number(button.dataset.projectIndex)
            );

        });

        track.addEventListener(
            "scroll",
            () => {

                if (carouselQueued) return;

                carouselQueued = true;

                requestAnimationFrame(updateCarousel);

            },
            { passive: true }
        );

        track.addEventListener("keydown",event => {

            if (event.target !== track) return;

            if (event.key === "ArrowRight") {

                event.preventDefault();

                goToProject(carouselIndex + 1);

            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                goToProject(carouselIndex - 1);

            }

        });

        function resizeCarousel() {

            renderDots();

            updateCarousel();

        }

        if ("ResizeObserver" in window) {

            new ResizeObserver(
                resizeCarousel
            ).observe(track);

        } else {

            window.addEventListener(
                "resize",
                resizeCarousel
            );

        }

        resizeCarousel();

        /* =============================================
           SMOOTH NAVIGATION
           ============================================= */

        root.addEventListener("click",event => {

            const link =
                event.target.closest('a[href^="#ab-"]');

            if (!link) return;

            const target = document.getElementById(
                link.getAttribute("href").slice(1)
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        });

        /* =============================================
           PORTRAIT TILT
           ============================================= */

        const portrait = $("#ab-portrait-frame");

        const portraitScene = $(".ab-portrait-scene");

        if (CONFIG.enablePortraitTilt) {

            portraitScene.addEventListener(
                "pointermove",
                event => {

                    if (
                        reducedMotion.matches ||
                        !finePointer.matches
                    ) return;

                    const rect =
                        portraitScene.getBoundingClientRect();

                    const x =
                        (event.clientX - rect.left) /
                        rect.width - .5;

                    const y =
                        (event.clientY - rect.top) /
                        rect.height - .5;

                    portrait.style.transform =

                        `rotateY(${x * 10}deg)
                         rotateX(${-y * 10}deg)`;

                }
            );

            portraitScene.addEventListener(
                "pointerleave",
                () => {

                    portrait.style.transform = "";

                }
            );

        }

        /* =============================================
           MAGNETIC BUTTONS
           ============================================= */

        if (CONFIG.enableMagneticButtons) {

            $$(".ab-magnetic").forEach(button => {

                button.addEventListener(
                    "pointermove",
                    event => {

                        if (
                            reducedMotion.matches ||
                            !finePointer.matches
                        ) return;

                        const rect =
                            button.getBoundingClientRect();

                        const x =
                            event.clientX -
                            rect.left -
                            rect.width / 2;

                        const y =
                            event.clientY -
                            rect.top -
                            rect.height / 2;

                        button.style.transform =
                            `translate(${x * .1}px,${y * .1}px)`;

                    }
                );

                button.addEventListener(
                    "pointerleave",
                    () => {

                        button.style.transform = "";

                    }
                );

            });

        }

        /* =============================================
           CURSOR REACTIVE CARDS
           ============================================= */

        root.addEventListener(
            "pointermove",
            event => {

                if (
                    reducedMotion.matches ||
                    !finePointer.matches
                ) return;

                const card = event.target.closest(

                    ".ab-identity-card," +
                    ".ab-skill-card," +
                    ".ab-principle-card," +
                    ".ab-interest-card"

                );

                if (!card) return;

                const rect = card.getBoundingClientRect();

                card.style.setProperty(
                    "--ab-x",
                    event.clientX - rect.left + "px"
                );

                card.style.setProperty(
                    "--ab-y",
                    event.clientY - rect.top + "px"
                );

            },
            { passive: true }
        );

        /* =============================================
           CONTACT FORM
           ============================================= */

        const form = $("#ab-contact-form");

        const message = $("#ab-message");

        const submit = $("#ab-submit");

        const status = $("#ab-form-status");

        const success = $("#ab-form-success");

        let submitting = false;

        function updateCharacterCount() {

            $("#ab-character-count").textContent =
                String(message.value.length);

        }

        message.addEventListener(
            "input",
            updateCharacterCount
        );

        updateCharacterCount();

        function setStatus(text,state = "") {

            status.textContent = text;

            status.dataset.state = state;

        }

        form.addEventListener(
            "submit",
            async event => {

                event.preventDefault();

                if (submitting) return;

                if (!form.reportValidity()) return;

                const data = new FormData(form);

                const payload = {

                    name: String(
                        data.get("name") || ""
                    ).trim(),

                    email: String(
                        data.get("email") || ""
                    ).trim(),

                    company: String(
                        data.get("company") || ""
                    ).trim(),

                    subject: String(
                        data.get("subject") || ""
                    ),

                    message: String(
                        data.get("message") || ""
                    ).trim(),

                    website_check: String(
                        data.get("website_check") || ""
                    ),

                    consent:
                        data.get("consent") === "on",

                    source: "about-page"

                };

                if (
                    !payload.name ||
                    payload.message.length < 10 ||
                    !payload.consent
                ) {

                    setStatus(
                        "Please complete the required fields.",
                        "error"
                    );

                    return;

                }

                submitting = true;

                submit.disabled = true;

                submit.textContent = "Sending message…";

                form.setAttribute("aria-busy","true");

                setStatus("");

                const controller = new AbortController();

                const timeout = setTimeout(
                    () => controller.abort(),
                    20000
                );

                try {

                    const response = await fetch(
                        CONFIG.contactEndpoint,
                        {

                            method: "POST",

                            credentials: "same-origin",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify(payload),

                            signal: controller.signal

                        }
                    );

                    const result = await response.json();

                    if (
                        !response.ok ||
                        result.success !== true
                    ) {

                        throw new Error(

                            typeof result.message === "string"

                                ? result.message

                                : "Message could not be sent."

                        );

                    }

                    form.hidden = true;

                    success.hidden = false;

                    success.tabIndex = -1;

                    success.focus();

                    form.reset();

                    updateCharacterCount();

                } catch (error) {

                    const explanation =
                        error.name === "AbortError"

                            ? "The request timed out. Delivery could not be confirmed."

                            : "Your message could not be confirmed.";

                    setStatus(

                        explanation +

                        " Your message is still in the form. " +

                        "Please try again or email " +

                        "robbiecalvin8@gmail.com directly.",

                        "error"

                    );

                } finally {

                    clearTimeout(timeout);

                    submitting = false;

                    submit.disabled = false;

                    submit.textContent = "Send Message ↗";

                    form.removeAttribute("aria-busy");

                }

            }
        );

        $("#ab-send-another").addEventListener(
            "click",
            () => {

                success.hidden = true;

                form.hidden = false;

                setStatus("");

                form.querySelector('[name="name"]').focus();

            }
        );

        /* =============================================
           SCROLL REVEAL
           ============================================= */

        if (
            "IntersectionObserver" in window &&
            !reducedMotion.matches
        ) {

            root.classList.add("ab-js");

            const observer = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.add(
                            "ab-visible"
                        );

                        observer.unobserve(entry.target);

                    });

                },
                {
                    threshold: .08
                }
            );

            $$(".ab-reveal").forEach((element,index) => {

                element.style.setProperty(
                    "--ab-delay",
                    (index % 4) * 60 + "ms"
                );

                observer.observe(element);

            });

            reducedMotion.addEventListener(
                "change",
                event => {

                    if (!event.matches) return;

                    observer.disconnect();

                    $$(".ab-reveal").forEach(element => {

                        element.classList.add("ab-visible");

                    });

                }
            );

        }

        reducedMotion.addEventListener("change",event => {

            if (!event.matches) return;

            portrait.style.transform = "";

            $$(".ab-magnetic").forEach(button => {

                button.style.transform = "";

            });

        });

        /* =============================================
           SCROLL PROGRESS
           ============================================= */

        let scrollQueued = false;

        function updateScroll() {

            scrollQueued = false;

            const rect = root.getBoundingClientRect();

            const available = Math.max(
                1,
                rect.height - window.innerHeight
            );

            const percentage = Math.max(
                0,
                Math.min(
                    100,
                    -rect.top / available * 100
                )
            );

            $("#ab-scroll-progress").style.width =
                percentage + "%";

        }

        function scheduleScroll() {

            if (scrollQueued) return;

            scrollQueued = true;

            requestAnimationFrame(updateScroll);

        }

        window.addEventListener(
            "scroll",
            scheduleScroll,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            scheduleScroll
        );

        updateScroll();

        /* =============================================
           COPPER PARTICLE ENGINE
           ============================================= */

        function initializeParticles() {

            if (!CONFIG.enableParticles) return;

            const canvas = $("#ab-particles");

            const hero = $(".ab-hero");

            const context = canvas.getContext("2d");

            if (!context) return;

            let width = 0;

            let height = 0;

            let particles = [];

            let frame = null;

            let visible = true;

            let lastTime = 0;

            const pointer = {

                x: -9999,

                y: -9999

            };

            function resize() {

                const rect = hero.getBoundingClientRect();

                width = Math.max(1,rect.width);

                height = Math.max(1,rect.height);

                const ratio = Math.min(

                    window.devicePixelRatio || 1,

                    2,

                    Math.sqrt(4000000 / (width * height))

                );

                canvas.width =
                    Math.round(width * ratio);

                canvas.height =
                    Math.round(height * ratio);

                context.setTransform(
                    ratio,0,0,ratio,0,0
                );

                const count = width < 650

                    ? Math.floor(CONFIG.particleCount / 2)

                    : CONFIG.particleCount;

                particles = Array.from(
                    { length: count },
                    () => ({

                        x: Math.random() * width,

                        y: Math.random() * height,

                        vx: (Math.random() - .5) * .3,

                        vy: (Math.random() - .5) * .3,

                        size: .6 + Math.random() * 1.5,

                        opacity: .15 + Math.random() * .45

                    })
                );

            }

            function draw(time) {

                frame = null;

                if (
                    reducedMotion.matches ||
                    document.hidden ||
                    !visible
                ) return;

                if (lastTime && time - lastTime < 30) {

                    frame = requestAnimationFrame(draw);

                    return;

                }

                const delta = lastTime

                    ? Math.min(
                        (time - lastTime) / 16.67,
                        3
                    )

                    : 1;

                lastTime = time;

                context.clearRect(0,0,width,height);

                for (const particle of particles) {

                    particle.x += particle.vx * delta;

                    particle.y += particle.vy * delta;

                    const dx = particle.x - pointer.x;

                    const dy = particle.y - pointer.y;

                    const distance = Math.hypot(dx,dy);

                    if (distance > 0 && distance < 110) {

                        const force =
                            (1 - distance / 110) * .6;

                        particle.x += dx / distance * force;

                        particle.y += dy / distance * force;

                    }

                    if (particle.x < 0) particle.x = width;

                    if (particle.x > width) particle.x = 0;

                    if (particle.y < 0) particle.y = height;

                    if (particle.y > height) particle.y = 0;

                    context.beginPath();

                    context.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    context.fillStyle =
                        `rgba(219,166,120,${particle.opacity})`;

                    context.fill();

                }

                for (let i = 0; i < particles.length; i++) {

                    for (
                        let j = i + 1;
                        j < particles.length;
                        j++
                    ) {

                        const a = particles[i];

                        const b = particles[j];

                        const distance = Math.hypot(
                            a.x - b.x,
                            a.y - b.y
                        );

                        const limit =
                            CONFIG.particleConnectionDistance;

                        if (distance > limit) continue;

                        context.beginPath();

                        context.moveTo(a.x,a.y);

                        context.lineTo(b.x,b.y);

                        context.strokeStyle =

                            `rgba(219,166,120,${

                                (1 - distance / limit) * .13

                            })`;

                        context.lineWidth = .7;

                        context.stroke();

                    }

                }

                frame = requestAnimationFrame(draw);

            }

            function synchronize() {

                const shouldRun =

                    !reducedMotion.matches &&

                    !document.hidden &&

                    visible;

                if (!shouldRun) {

                    if (frame !== null) {

                        cancelAnimationFrame(frame);

                        frame = null;

                    }

                    lastTime = 0;

                    return;

                }

                if (frame === null) {

                    frame = requestAnimationFrame(draw);

                }

            }

            hero.addEventListener(
                "pointermove",
                event => {

                    const rect =
                        hero.getBoundingClientRect();

                    pointer.x =
                        event.clientX - rect.left;

                    pointer.y =
                        event.clientY - rect.top;

                }
            );

            hero.addEventListener(
                "pointerleave",
                () => {

                    pointer.x = -9999;

                    pointer.y = -9999;

                }
            );

            if ("ResizeObserver" in window) {

                new ResizeObserver(
                    resize
                ).observe(hero);

            } else {

                window.addEventListener(
                    "resize",
                    resize
                );

            }

            if ("IntersectionObserver" in window) {

                new IntersectionObserver(entries => {

                    visible = entries[0].isIntersecting;

                    synchronize();

                }).observe(hero);

            }

            document.addEventListener(
                "visibilitychange",
                synchronize
            );

            reducedMotion.addEventListener(
                "change",
                synchronize
            );

            resize();

            synchronize();

        }

        initializeParticles();

        console.info(
            "[RobbieCalvin] About page initialized."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );

    } else {

        initialize();

    }

})();


/* ===== JS: aeoseo/script.js ===== */

(() => {

    "use strict";

    /* =========================================
       ROBBIECALVIN.COM
       SEARCH INTELLIGENCE ENGINE
       ========================================= */

    const CONFIG = {

        contactEndpoint: "/wp-json/robbie/v1/contact",

        particles: 65,

        particleDistance: 125,

        currency: "CAD",

        locale: "en-CA"

    };

    /* =========================================
       SEO SERVICES
       ========================================= */

    const SEO_SERVICES = [

        {
            icon: "⌕",
            title: "Technical SEO Audits",
            description:
                "Identify crawlability issues, indexing problems, broken links, metadata gaps and technical opportunities."
        },

        {
            icon: "◎",
            title: "Keyword Research",
            description:
                "Discover relevant search terms, customer questions, search intent and realistic content opportunities."
        },

        {
            icon: "▤",
            title: "On-Page Optimization",
            description:
                "Improve page titles, descriptions, headings, internal links and the organization of website content."
        },

        {
            icon: "↗",
            title: "Competitor Intelligence",
            description:
                "Understand competitor search strategies, content coverage and opportunities for differentiation."
        },

        {
            icon: "⌖",
            title: "Local SEO",
            description:
                "Strengthen location-specific content, business information consistency and local discovery foundations."
        },

        {
            icon: "◴",
            title: "Performance Optimization",
            description:
                "Identify website speed, mobile usability and user experience improvements that support search accessibility."
        },

        {
            icon: "↔",
            title: "Authority & Link Analysis",
            description:
                "Review available backlink information and identify legitimate opportunities to strengthen website credibility."
        },

        {
            icon: "W",
            title: "WordPress & WooCommerce SEO",
            description:
                "Improve website structure, product metadata, categories, indexing settings and platform-specific SEO foundations."
        },

        {
            icon: "▥",
            title: "Search Performance Reporting",
            description:
                "Review available search impressions, clicks, query data and progress against agreed optimization objectives."
        }

    ];

    /* =========================================
       AEO SERVICES
       ========================================= */

    const AEO_SERVICES = [

        {
            icon: "✦",
            title: "AI Discoverability Audit",
            description:
                "Assess content accessibility, business information consistency and sampled visibility in relevant answer experiences."
        },

        {
            icon: "?",
            title: "Question Intelligence",
            description:
                "Identify the questions potential customers ask when researching businesses, products and services."
        },

        {
            icon: "≡",
            title: "Answer-First Content",
            description:
                "Develop clear, useful and direct answers supported by relevant context and factual information."
        },

        {
            icon: "{ }",
            title: "Structured Data",
            description:
                "Implement appropriate schema markup that describes your business, services and relevant page content."
        },

        {
            icon: "◎",
            title: "Entity Optimization",
            description:
                "Clarify your business identity, service offerings, location and relationships across relevant content."
        },

        {
            icon: "✓",
            title: "Content Credibility",
            description:
                "Improve factual clarity, source attribution, authorship information and the presentation of business expertise."
        },

        {
            icon: "↔",
            title: "Conversational Search",
            description:
                "Align content with natural-language questions and the ways customers describe their needs."
        },

        {
            icon: "⌘",
            title: "Content Accessibility",
            description:
                "Review whether important business information is accessible to relevant search and answer systems."
        },

        {
            icon: "▥",
            title: "AI Visibility Monitoring",
            description:
                "Periodically sample relevant AI-generated answers and record observable mentions, references and opportunities."
        }

    ];

    /* =========================================
       PRICING

       Edit prices and scope here.
       Calculator and pricing cards use this
       single source of truth.
       ========================================= */

    const PACKAGES = [

        {
            id: "seo-audit",
            category: "seo",
            name: "SEO Audit",
            price: 99,
            period: "one-time",
            label: "START HERE",
            description:
                "Understand your current SEO foundations before investing in improvements.",
            features: [
                "Technical review of up to 10 pages",
                "Metadata and heading assessment",
                "Indexability review",
                "Basic keyword opportunities",
                "Mobile and performance review",
                "Prioritized recommendations report"
            ]
        },

        {
            id: "seo-foundation",
            category: "seo",
            name: "SEO Foundation",
            price: 249,
            period: "one-time",
            featured: true,
            label: "RECOMMENDED START",
            description:
                "Establish stronger search foundations for a small business website.",
            features: [
                "SEO audit included",
                "Optimization of up to 5 pages",
                "Page titles and descriptions",
                "Heading and internal link improvements",
                "Sitemap and indexing review",
                "Search Console setup assistance",
                "Implementation summary"
            ]
        },

        {
            id: "seo-growth",
            category: "seo",
            name: "SEO Growth",
            price: 199,
            period: "monthly",
            label: "ONGOING OPTIMIZATION",
            description:
                "Continue improving your website through focused monthly SEO work.",
            features: [
                "Monthly technical review",
                "Up to 2 hours of optimization work",
                "Keyword opportunity monitoring",
                "Content recommendations",
                "Search performance review",
                "Monthly progress summary"
            ]
        },

        {
            id: "aeo-audit",
            category: "aeo",
            name: "AEO Audit",
            price: 149,
            period: "one-time",
            label: "START HERE",
            description:
                "Understand how well your business information is prepared for answer-based search.",
            features: [
                "Content review of up to 10 pages",
                "Structured data assessment",
                "Business identity consistency review",
                "Customer question opportunities",
                "Sampled AI visibility assessment",
                "Prioritized recommendations report"
            ]
        },

        {
            id: "aeo-foundation",
            category: "aeo",
            name: "AEO Foundation",
            price: 349,
            period: "one-time",
            featured: true,
            label: "AI SEARCH FOUNDATIONS",
            description:
                "Improve the clarity and structure of your business information.",
            features: [
                "AEO audit included",
                "Optimization of up to 5 pages",
                "Up to 10 question-and-answer entries",
                "Appropriate structured data",
                "Business entity improvements",
                "Content accessibility review",
                "Implementation summary"
            ]
        },

        {
            id: "aeo-growth",
            category: "aeo",
            name: "AEO Growth",
            price: 249,
            period: "monthly",
            label: "ONGOING AI DISCOVERABILITY",
            description:
                "Develop and refine answer-focused content as search experiences evolve.",
            features: [
                "Monthly sampled AI visibility review",
                "Up to 2 hours of optimization work",
                "Question opportunity research",
                "Answer-focused content improvements",
                "Structured data review",
                "Monthly progress summary"
            ]
        },

        {
            id: "combined-foundation",
            category: "combined",
            name: "Visibility Foundation",
            price: 499,
            period: "one-time",
            featured: true,
            label: "BEST COMBINED VALUE",
            description:
                "Build coordinated SEO and AEO foundations in one optimization project.",
            features: [
                "Combined SEO and AEO audit",
                "Optimization of up to 5 pages",
                "Keyword and question research",
                "Metadata and content improvements",
                "Up to 10 question-and-answer entries",
                "Appropriate structured data",
                "Business entity improvements",
                "Search Console setup assistance",
                "Combined implementation report"
            ]
        },

        {
            id: "combined-growth",
            category: "combined",
            name: "Visibility Management",
            price: 399,
            period: "monthly",
            label: "COMPLETE ONGOING STRATEGY",
            description:
                "Maintain a connected traditional and AI search optimization strategy.",
            features: [
                "Monthly SEO and AEO review",
                "Up to 4 hours of optimization work",
                "Keyword and question research",
                "Technical and content improvements",
                "Sampled AI visibility monitoring",
                "Search performance reporting",
                "Monthly strategy recommendations"
            ]
        }

    ];

    /* =========================================
       SEARCH DEMONSTRATION DATA
       ========================================= */

    const SEARCH_DEMOS = {

        seo: {

            query: "website designer near me",

            html: `

                <div class="sa-result sa-result-featured">

                    <small>yourbusiness.example / services</small>

                    <strong>
                        Your Business | Professional Website Design
                    </strong>

                    <p>
                        Custom website design for small businesses.
                        Explore services, pricing and project enquiries.
                    </p>

                </div>

                <div class="sa-result"
                     style="animation-delay:80ms">

                    <small>example-directory.example</small>

                    <strong>
                        Website Design Business Directory
                    </strong>

                    <p>
                        Compare local digital service providers
                        and discover available services.
                    </p>

                </div>

                <div class="sa-result"
                     style="animation-delay:160ms">

                    <small>example-guide.example</small>

                    <strong>
                        How to Choose a Website Designer
                    </strong>

                    <p>
                        What to consider when building
                        your next business website.
                    </p>

                </div>

            `

        },

        aeo: {

            query: "Who can build a website for my small business?",

            html: `

                <div class="sa-answer">

                    <div class="sa-answer-label">
                        ✦ AI ANSWER SIMULATION
                    </div>

                    <p>
                        When choosing a website designer,
                        consider your budget, required features,
                        design preferences and ongoing
                        maintenance needs.
                    </p>

                    <p>
                        <strong>Your Business</strong>
                        is a fictional example of a provider
                        whose website clearly explains its
                        services, pricing and development process.
                    </p>

                    <p>
                        Clear and accessible business information
                        can help answer systems understand
                        what a company offers.
                    </p>

                    <span class="sa-source">
                        Illustrative source: yourbusiness.example
                    </span>

                </div>

            `

        }

    };

    const TRANSFORM_EXAMPLES = {

        before: `

            <div class="sa-transform-example">

                <span class="sa-transform-label">
                    ORIGINAL CONTENT
                </span>

                <h3>Welcome to Our Company</h3>

                <p>
                    We provide great services at affordable
                    prices. Our team is dedicated to delivering
                    quality and customer satisfaction.
                    Contact us today to learn more.
                </p>

                <ul class="sa-checklist">
                    <li>Business offering is unclear</li>
                    <li>Limited location information</li>
                    <li>No specific customer questions answered</li>
                </ul>

            </div>

        `,

        after: `

            <div class="sa-transform-example">

                <span class="sa-transform-label">
                    OPTIMIZED CONTENT EXAMPLE
                </span>

                <h3>
                    Professional Website Design for
                    Vancouver Small Businesses
                </h3>

                <p>
                    We build mobile-friendly business websites
                    with clear service information, contact
                    forms and search-friendly page structures.
                </p>

                <h3>What is included in a landing page?</h3>

                <p>
                    A landing page can include a business
                    introduction, service descriptions,
                    customer contact options and a responsive
                    design.
                </p>

                <ul class="sa-checklist">
                    <li>Clear service and audience</li>
                    <li>Relevant location information</li>
                    <li>Direct answer to a customer question</li>
                </ul>

            </div>

        `

    };

    /* =========================================
       INITIALIZATION
       ========================================= */

    function initialize() {

        const root = document.getElementById("sa-page");

        if (!root || root.dataset.initialized) return;

        root.dataset.initialized = "true";

        const $ = selector => root.querySelector(selector);

        const $$ = selector =>
            [...root.querySelectorAll(selector)];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const finePointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        const money = new Intl.NumberFormat(
            CONFIG.locale,
            {
                style: "currency",
                currency: CONFIG.currency,
                currencyDisplay: "narrowSymbol",
                maximumFractionDigits: 0
            }
        );

        const escapeHTML = value =>
            String(value ?? "").replace(
                /[&<>"']/g,
                character => ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                })[character]
            );

        const getPackage = id =>
            PACKAGES.find(item => item.id === id);

        /* =========================================
           SERVICE CARDS
           ========================================= */

        function renderServices(selector, services) {

            $(selector).innerHTML = services.map(item => `

                <article class="sa-card sa-reveal">

                    <div class="sa-icon" aria-hidden="true">
                        ${escapeHTML(item.icon)}
                    </div>

                    <h3>${escapeHTML(item.title)}</h3>

                    <p>${escapeHTML(item.description)}</p>

                </article>

            `).join("");

        }

        renderServices("#sa-seo-grid", SEO_SERVICES);

        renderServices("#sa-aeo-grid", AEO_SERVICES);

        /* =========================================
           INTERACTIVE SEARCH SIMULATOR
           ========================================= */

        let typingTimer = null;

        function renderSearch(mode) {

            const demo = SEARCH_DEMOS[mode];

            if (!demo) return;

            clearTimeout(typingTimer);

            $$("[data-search-mode]").forEach(button => {

                button.setAttribute(
                    "aria-pressed",
                    String(button.dataset.searchMode === mode)
                );

            });

            const query = $("#sa-search-query");

            const results = $("#sa-search-results");

            results.innerHTML = demo.html;

            if (reducedMotion.matches) {

                query.textContent = demo.query;

                return;

            }

            query.textContent = "";

            let index = 0;

            function type() {

                query.textContent =
                    demo.query.slice(0, ++index);

                if (index < demo.query.length) {

                    typingTimer = setTimeout(type, 24);

                }

            }

            type();

        }

        $$("[data-search-mode]").forEach(button => {

            button.addEventListener("click", () => {

                renderSearch(button.dataset.searchMode);

            });

        });

        renderSearch("seo");

        /* =========================================
           CONTENT TRANSFORMATION
           ========================================= */

        function renderTransformation(mode) {

            if (!TRANSFORM_EXAMPLES[mode]) return;

            $("#sa-transform-content").innerHTML =
                TRANSFORM_EXAMPLES[mode];

            $$("[data-transform]").forEach(button => {

                button.setAttribute(
                    "aria-pressed",
                    String(button.dataset.transform === mode)
                );

            });

        }

        $$("[data-transform]").forEach(button => {

            button.addEventListener("click", () => {

                renderTransformation(button.dataset.transform);

            });

        });

        renderTransformation("before");

        /* =========================================
           DYNAMIC PRICING
           ========================================= */

        function pricingCard(item) {

            return `

                <article class="sa-price-card
                    ${item.featured ? "sa-price-featured" : ""}">

                    <div class="sa-price-label">
                        ${escapeHTML(item.label)}
                    </div>

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>${escapeHTML(item.description)}</p>

                    <div class="sa-price">

                        <strong>
                            ${money.format(item.price)}
                        </strong>

                        <span>
                            ${item.period === "monthly"
                                ? "/ month"
                                : "one-time"}
                        </span>

                    </div>

                    <ul class="sa-checklist">

                        ${item.features.map(feature => `

                            <li>${escapeHTML(feature)}</li>

                        `).join("")}

                    </ul>

                    <button type="button"
                            data-select-package="${item.id}"
                            class="sa-button
                            ${item.featured
                                ? "sa-primary"
                                : "sa-secondary"}">

                        Choose This Package ↗

                    </button>

                </article>

            `;

        }

        function renderPricing(category) {

            $$("[data-price-category]").forEach(button => {

                button.setAttribute(
                    "aria-pressed",
                    String(
                        button.dataset.priceCategory === category
                    )
                );

            });

            const items = PACKAGES.filter(
                item => item.category === category
            );

            const grid = $("#sa-pricing-grid");

            grid.classList.toggle(
                "sa-two",
                items.length === 2
            );

            grid.classList.toggle(
                "sa-three",
                items.length !== 2
            );

            grid.innerHTML = items.map(pricingCard).join("");

        }

        $$("[data-price-category]").forEach(button => {

            button.addEventListener("click", () => {

                renderPricing(button.dataset.priceCategory);

            });

        });

        renderPricing("combined");

        /* =========================================
           ESTIMATE CALCULATOR
           ========================================= */

        const initialSelect = $("#sa-initial-service");

        const monthlySelect = $("#sa-monthly-service");

        const enquirySelect = $("#sa-enquiry-service");

        function packageLabel(item) {

            return `${item.name} — ${money.format(item.price)}${
                item.period === "monthly" ? "/month" : ""
            }`;

        }

        function populateSelect(select, period, defaultId) {

            select.replaceChildren(
                new Option(
                    period === "monthly"
                        ? "No monthly service"
                        : "No initial package",
                    "none"
                )
            );

            PACKAGES.filter(
                item => item.period === period
            ).forEach(item => {

                select.add(
                    new Option(packageLabel(item), item.id)
                );

            });

            select.value = defaultId || "none";

        }

        populateSelect(
            initialSelect,
            "one-time",
            "combined-foundation"
        );

        populateSelect(
            monthlySelect,
            "monthly",
            "none"
        );

        enquirySelect.replaceChildren(
            new Option("Select a service", "")
        );

        PACKAGES.forEach(item => {

            enquirySelect.add(
                new Option(packageLabel(item), item.id)
            );

        });

        enquirySelect.add(
            new Option("Custom SEO + AEO package", "custom")
        );

        enquirySelect.add(
            new Option("Not sure — consultation", "consultation")
        );

        let selectedEstimate = null;

        function updateEstimate() {

            const initial = getPackage(initialSelect.value);

            const monthly = getPackage(monthlySelect.value);

            const initialPrice = initial?.price || 0;

            const monthlyPrice = monthly?.price || 0;

            $("#sa-initial-total").textContent =
                money.format(initialPrice);

            $("#sa-monthly-total").textContent =
                money.format(monthlyPrice);

            $("#sa-first-month").textContent =
                money.format(initialPrice + monthlyPrice);

            $("#sa-request-estimate").disabled =
                !initial && !monthly;

            return {

                initial,

                monthly,

                initialPrice,

                monthlyPrice,

                firstMonth: initialPrice + monthlyPrice

            };

        }

        initialSelect.addEventListener("change", updateEstimate);

        monthlySelect.addEventListener("change", updateEstimate);

        updateEstimate();

        function scrollToEnquiry() {

            $("#sa-enquiry").scrollIntoView({

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        }

        function selectPackage(id) {

            const item = getPackage(id);

            if (!item) return;

            selectedEstimate = null;

            enquirySelect.value = id;

            scrollToEnquiry();

        }

        root.addEventListener("click", event => {

            const button =
                event.target.closest("[data-select-package]");

            if (!button) return;

            selectPackage(button.dataset.selectPackage);

        });

        enquirySelect.addEventListener("change", () => {

            selectedEstimate = null;

        });

        $("#sa-request-estimate").addEventListener(
            "click",
            () => {

                const estimate = updateEstimate();

                if (!estimate.initial && !estimate.monthly) {
                    return;
                }

                enquirySelect.value = "custom";

                selectedEstimate = estimate;

                scrollToEnquiry();

            }
        );

        /* =========================================
           CONTACT FORM

           Reuses the contact endpoint from
           the About Me page.
           ========================================= */

        const form = $("#sa-enquiry-form");

        const submit = $("#sa-submit");

        const status = $("#sa-form-status");

        let submitting = false;

        function setStatus(message, state = "") {

            status.textContent = message;

            status.dataset.state = state;

        }

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (submitting || !form.reportValidity()) return;

            const data = new FormData(form);

            const name = String(data.get("name") || "").trim();

            const email = String(data.get("email") || "").trim();

            const goals = String(data.get("message") || "").trim();

            const consent = data.get("consent") === "on";

            if (!name || goals.length < 10 || !consent) {

                setStatus(
                    "Please complete the required fields.",
                    "error"
                );

                return;

            }

            const selected = getPackage(data.get("service"));

            const serviceName = selected

                ? packageLabel(selected)

                : data.get("service") === "custom"

                    ? "Custom SEO + AEO package"

                    : "Optimization consultation";

            let estimateText = "";

            if (selectedEstimate) {

                estimateText = [

                    "",

                    "REQUESTED ESTIMATE",

                    `Initial package: ${
                        selectedEstimate.initial?.name || "None"
                    }`,

                    `Ongoing package: ${
                        selectedEstimate.monthly?.name || "None"
                    }`,

                    `One-time: ${
                        money.format(selectedEstimate.initialPrice)
                    } CAD`,

                    `Monthly: ${
                        money.format(selectedEstimate.monthlyPrice)
                    } CAD`,

                    `Estimated first month: ${
                        money.format(selectedEstimate.firstMonth)
                    } CAD`

                ].join("\n");

            }

            const payload = {

                name,

                email,

                company: String(data.get("company") || "").trim(),

                // Existing contact endpoint accepts this topic.
                subject: "General enquiry",

                message: [

                    "SEO / AEO SERVICE ENQUIRY",

                    `Website: ${
                        data.get("website") || "Not provided"
                    }`,

                    `Service: ${serviceName}`,

                    estimateText,

                    "",

                    "BUSINESS GOALS",

                    goals

                ].join("\n"),

                consent,

                website_check: String(
                    data.get("website_check") || ""
                ),

                source: "seo-aeo-page"

            };

            submitting = true;

            submit.disabled = true;

            submit.textContent = "Sending enquiry…";

            form.setAttribute("aria-busy", "true");

            setStatus("");

            const controller = new AbortController();

            const timeout = setTimeout(
                () => controller.abort(),
                20000
            );

            try {

                const response = await fetch(
                    CONFIG.contactEndpoint,
                    {

                        method: "POST",

                        credentials: "same-origin",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(payload),

                        signal: controller.signal

                    }
                );

                const result = await response.json();

                if (!response.ok || result.success !== true) {

                    throw new Error("Submission failed");

                }

                form.reset();

                selectedEstimate = null;

                setStatus(

                    "Thank you. Your enquiry has been accepted " +
                    "for email delivery.",

                    "success"

                );

            } catch (error) {

                setStatus(

                    "Delivery could not be confirmed. " +
                    "Your information is still in the form. " +
                    "Please try again or email " +
                    "robbiecalvin8@gmail.com directly.",

                    "error"

                );

            } finally {

                clearTimeout(timeout);

                submitting = false;

                submit.disabled = false;

                submit.textContent = "Send My Enquiry ↗";

                form.removeAttribute("aria-busy");

            }

        });

        /* =========================================
           FAQ ACCORDION
           ========================================= */

        $$(".sa-faq details").forEach(detail => {

            detail.addEventListener("toggle", () => {

                if (!detail.open) return;

                $$(".sa-faq details").forEach(other => {

                    if (other !== detail) other.open = false;

                });

            });

        });

        /* =========================================
           SMOOTH INTERNAL NAVIGATION
           ========================================= */

        root.addEventListener("click", event => {

            const link =
                event.target.closest('a[href^="#sa-"]');

            if (!link) return;

            const target = document.getElementById(
                link.getAttribute("href").slice(1)
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        });

        /* =========================================
           CURSOR-REACTIVE CARD LIGHTING
           ========================================= */

        root.addEventListener(
            "pointermove",
            event => {

                if (
                    reducedMotion.matches ||
                    !finePointer.matches
                ) return;

                const card = event.target.closest(".sa-card");

                if (!card) return;

                const rect = card.getBoundingClientRect();

                card.style.setProperty(
                    "--sa-x",
                    `${event.clientX - rect.left}px`
                );

                card.style.setProperty(
                    "--sa-y",
                    `${event.clientY - rect.top}px`
                );

            },
            { passive: true }
        );

        /* =========================================
           MAGNETIC HERO BUTTON
           ========================================= */

        $$(".sa-magnetic").forEach(button => {

            button.addEventListener("pointermove", event => {

                if (
                    reducedMotion.matches ||
                    !finePointer.matches
                ) return;

                const rect = button.getBoundingClientRect();

                const x =
                    event.clientX - rect.left - rect.width / 2;

                const y =
                    event.clientY - rect.top - rect.height / 2;

                button.style.transform =
                    `translate(${x * .1}px,${y * .1}px)`;

            });

            button.addEventListener("pointerleave", () => {

                button.style.transform = "";

            });

        });

        /* =========================================
           ANIMATED DASHBOARD COUNTERS
           ========================================= */

        function animateCounters(container) {

            container.querySelectorAll("[data-count]")
                .forEach(element => {

                    const target = Number(element.dataset.count);

                    const suffix = element.dataset.suffix || "";

                    if (reducedMotion.matches) {

                        element.textContent = target + suffix;

                        return;

                    }

                    const start = performance.now();

                    function tick(now) {

                        const progress = Math.min(
                            1,
                            (now - start) / 1200
                        );

                        const eased =
                            1 - Math.pow(1 - progress, 3);

                        element.textContent =

                            Math.round(target * eased) + suffix;

                        if (
                            progress < 1 &&
                            !reducedMotion.matches
                        ) {

                            requestAnimationFrame(tick);

                        } else {

                            element.textContent =
                                target + suffix;

                        }

                    }

                    requestAnimationFrame(tick);

                });

        }

        /* =========================================
           SCROLL REVEAL
           ========================================= */

        if (
            "IntersectionObserver" in window &&
            !reducedMotion.matches
        ) {

            root.classList.add("sa-js");

            const observer = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.add("sa-visible");

                        if (
                            entry.target.classList.contains(
                                "sa-dashboard"
                            )
                        ) {

                            animateCounters(entry.target);

                        }

                        observer.unobserve(entry.target);

                    });

                },
                { threshold: .08 }
            );

            $$(".sa-reveal").forEach((element, index) => {

                element.style.setProperty(
                    "--sa-delay",
                    `${(index % 3) * 65}ms`
                );

                observer.observe(element);

            });

            reducedMotion.addEventListener("change", event => {

                if (!event.matches) return;

                observer.disconnect();

                $$(".sa-reveal").forEach(element => {

                    element.classList.add("sa-visible");

                });

            });

        }

        /* =========================================
           EMERALD PARTICLE ENGINE
           ========================================= */

        function initializeParticles() {

            const canvas = $("#sa-particles");

            const hero = $(".sa-hero");

            const context = canvas.getContext("2d");

            if (!context) return;

            let width = 1;

            let height = 1;

            let particles = [];

            let frame = null;

            let lastTime = 0;

            let visible = true;

            const pointer = {

                x: -9999,

                y: -9999

            };

            function resize() {

                const rect = hero.getBoundingClientRect();

                width = Math.max(1, rect.width);

                height = Math.max(1, rect.height);

                const ratio = Math.min(

                    window.devicePixelRatio || 1,

                    2,

                    Math.sqrt(4000000 / (width * height))

                );

                canvas.width = Math.round(width * ratio);

                canvas.height = Math.round(height * ratio);

                context.setTransform(ratio, 0, 0, ratio, 0, 0);

                const count = width < 650

                    ? Math.floor(CONFIG.particles / 2)

                    : CONFIG.particles;

                particles = Array.from(
                    { length: count },
                    () => ({

                        x: Math.random() * width,

                        y: Math.random() * height,

                        vx: (Math.random() - .5) * .3,

                        vy: (Math.random() - .5) * .3,

                        size: .6 + Math.random() * 1.5,

                        opacity: .12 + Math.random() * .4

                    })
                );

            }

            function draw(time) {

                frame = null;

                if (
                    reducedMotion.matches ||
                    document.hidden ||
                    !visible
                ) return;

                // Limit drawing to approximately 30 FPS.

                if (lastTime && time - lastTime < 30) {

                    frame = requestAnimationFrame(draw);

                    return;

                }

                const delta = lastTime

                    ? Math.min(3, (time - lastTime) / 16.67)

                    : 1;

                lastTime = time;

                context.clearRect(0, 0, width, height);

                for (const particle of particles) {

                    particle.x += particle.vx * delta;

                    particle.y += particle.vy * delta;

                    const dx = particle.x - pointer.x;

                    const dy = particle.y - pointer.y;

                    const distance = Math.hypot(dx, dy);

                    if (distance > 0 && distance < 120) {

                        const force =
                            (1 - distance / 120) * .65;

                        particle.x += dx / distance * force;

                        particle.y += dy / distance * force;

                    }

                    if (particle.x < 0) particle.x = width;

                    if (particle.x > width) particle.x = 0;

                    if (particle.y < 0) particle.y = height;

                    if (particle.y > height) particle.y = 0;

                    context.beginPath();

                    context.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    context.fillStyle =
                        `rgba(102,229,176,${particle.opacity})`;

                    context.fill();

                }

                for (let i = 0; i < particles.length; i++) {

                    for (
                        let j = i + 1;
                        j < particles.length;
                        j++
                    ) {

                        const a = particles[i];

                        const b = particles[j];

                        const distance = Math.hypot(
                            a.x - b.x,
                            a.y - b.y
                        );

                        if (distance > CONFIG.particleDistance) {
                            continue;
                        }

                        context.beginPath();

                        context.moveTo(a.x, a.y);

                        context.lineTo(b.x, b.y);

                        context.strokeStyle =

                            `rgba(102,229,176,${
                                (1 - distance /
                                CONFIG.particleDistance) * .13
                            })`;

                        context.lineWidth = .7;

                        context.stroke();

                    }

                }

                frame = requestAnimationFrame(draw);

            }

            function synchronize() {

                const shouldRun =

                    !reducedMotion.matches &&

                    !document.hidden &&

                    visible;

                if (!shouldRun) {

                    if (frame !== null) {

                        cancelAnimationFrame(frame);

                        frame = null;

                    }

                    lastTime = 0;

                    return;

                }

                if (frame === null) {

                    frame = requestAnimationFrame(draw);

                }

            }

            hero.addEventListener(
                "pointermove",
                event => {

                    if (!finePointer.matches) return;

                    const rect = hero.getBoundingClientRect();

                    pointer.x = event.clientX - rect.left;

                    pointer.y = event.clientY - rect.top;

                },
                { passive: true }
            );

            hero.addEventListener("pointerleave", () => {

                pointer.x = -9999;

                pointer.y = -9999;

            });

            if ("ResizeObserver" in window) {

                new ResizeObserver(resize).observe(hero);

            } else {

                window.addEventListener("resize", resize);

            }

            if ("IntersectionObserver" in window) {

                new IntersectionObserver(entries => {

                    visible = entries[0].isIntersecting;

                    synchronize();

                }).observe(hero);

            }

            document.addEventListener(
                "visibilitychange",
                synchronize
            );

            reducedMotion.addEventListener(
                "change",
                synchronize
            );

            resize();

            synchronize();

        }

        initializeParticles();

        reducedMotion.addEventListener("change", event => {

            if (!event.matches) return;

            clearTimeout(typingTimer);

            const active = $(
                '[data-search-mode][aria-pressed="true"]'
            );

            if (active) renderSearch(active.dataset.searchMode);

            $$(".sa-magnetic").forEach(button => {

                button.style.transform = "";

            });

        });

        console.info(
            "[RobbieCalvin] Search Intelligence page initialized."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );

    } else {

        initialize();

    }

})();


/* ===== JS: blog/script.js ===== */

/* =========================================================
   ROBBIECALVIN.COM
   THE JOURNAL
   INTERACTIVE PUBLICATION ENGINE
========================================================= */

(() => {

    "use strict";

    const CONFIG = {

        author: "Robbie Calvin",

        authorImage: "../assets/images/robbiecalvin.png",

        // Enable once WordPress is connected.
        useWordPress: false,

        wordpressEndpoint: "/wp-json/wp/v2/posts",

        // Server-side newsletter subscription endpoint.
        newsletterEndpoint: "",

        contactEmail: "robbiecalvin8@gmail.com",

        articlesPerPage: 9,

        featuredCount: 3,

        desktopParticles: 65,

        mobileParticles: 25,

        magneticStrength: 0.12,

        showEditorialPreviews: true

    };


    /* =====================================================
       CATEGORIES
    ===================================================== */

    const TOPICS = [

        {
            id: "ai",
            name: "Artificial Intelligence",
            icon: "◎",
            color: "#c4a5ff",
            description: "AI tools, agents and emerging technology."
        },

        {
            id: "vibe-coding",
            name: "Vibe Coding",
            icon: "</>",
            color: "#6ab7ff",
            description: "Building software with artificial intelligence."
        },

        {
            id: "entrepreneurship",
            name: "Entrepreneurship",
            icon: "↗",
            color: "#ffc857",
            description: "Building products, businesses and opportunities."
        },

        {
            id: "web-development",
            name: "Web Development",
            icon: "▦",
            color: "#66e5b0",
            description: "Design, development and digital experiences."
        },

        {
            id: "seo-aeo",
            name: "SEO & AEO",
            icon: "⌕",
            color: "#99f6e4",
            description: "Search visibility and digital growth."
        },

        {
            id: "lab",
            name: "The Lab",
            icon: "◇",
            color: "#a855f7",
            description: "Experiments, prototypes and emerging ideas."
        },

        {
            id: "project-diaries",
            name: "Project Diaries",
            icon: "▤",
            color: "#edb1a5",
            description: "Behind the scenes of my applications."
        },

        {
            id: "personal",
            name: "Personal Perspectives",
            icon: "✳",
            color: "#d49563",
            description: "Lessons, observations and experiences."
        },

        {
            id: "wordpress",
            name: "WordPress",
            icon: "W",
            color: "#8cbfff",
            description: "WordPress, WooCommerce and smarter workflows."
        }

    ];


    /* =====================================================
       BEHIND THE BUILD
    ===================================================== */

    const PROJECTS = [

        {
            name: "CodexMaster",
            color: "#c4a5ff",
            description:
                "Exploring ways to extend AI development capabilities."
        },

        {
            name: "Myra",
            color: "#6ab7ff",
            description:
                "Building tools for managing server infrastructure."
        },

        {
            name: "Badehaus X",
            color: "#ff657d",
            description:
                "The challenges of building a complex application."
        },

        {
            name: "GrowthMaster",
            color: "#66e5b0",
            description:
                "Exploring intelligent digital growth automation."
        },

        {
            name: "AvatarMaster",
            color: "#f472b6",
            description:
                "Experiments in AI-powered talking avatar creation."
        },

        {
            name: "QuickWoo",
            color: "#a855f7",
            description:
                "Rethinking everyday WooCommerce management."
        },

        {
            name: "MasterSuite",
            color: "#ffc857",
            description:
                "Building an interconnected business operating system."
        },

        {
            name: "Multirow Product Creator",
            color: "#34d399",
            description:
                "Solving repetitive WooCommerce product creation tasks."
        }

    ];


    /* =====================================================
       EDITORIAL PREVIEW ARTICLES

       These are original draft examples.
       Review before publishing as authored articles.

       Add new articles to this array or connect WordPress.
    ===================================================== */

    const PREVIEW_ARTICLES = [

        {

            id: "rise-of-vibe-coding",

            title:
                "The Rise of Vibe Coding: What Happens When Anyone Can Build Software?",

            category: "vibe-coding",

            excerpt:
                "AI is changing who gets to build technology, how ideas become products and what it means to be a software creator.",

            image: "../assets/images/blog/vibe-coding.webp",

            featured: true,

            date: null,

            preview: true,

            tags: [
                "AI",
                "software",
                "development",
                "creativity"
            ],

            sections: [

                {
                    heading: "A new relationship with software",

                    paragraphs: [

                        "For a long time, the distance between having an idea and turning it into software was measured in years of technical education, development experience and access to resources.",

                        "Artificial intelligence is beginning to change that relationship. A person can now describe an application, explore its architecture, generate an initial implementation and refine it through conversation."

                    ]
                },

                {
                    heading: "What vibe coding actually means",

                    paragraphs: [

                        "Vibe coding is an informal approach to software creation in which natural-language instructions and AI-assisted development play a central role.",

                        "Instead of manually writing every line of code, the creator describes the intended behaviour, evaluates the results and continuously guides the implementation.",

                        "The important distinction is that generating code is not the same thing as building reliable software."

                    ]
                },

                {
                    heading: "The importance of understanding",

                    paragraphs: [

                        "AI can accelerate development, but it cannot remove the need for sound judgement. Security, accessibility, architecture, testing and maintenance still matter.",

                        "The most valuable skill may increasingly be the ability to define a problem clearly, recognize a poor solution and guide a system toward a better one."

                    ]
                },

                {
                    heading: "A different kind of creator",

                    paragraphs: [

                        "The future of software development may involve more people who move fluidly between design, product thinking, engineering and entrepreneurship.",

                        "The barrier to starting is becoming smaller. The responsibility for what we build remains just as important."

                    ]
                }

            ]

        },


        {

            id: "ai-development-workflow",

            title:
                "How I Build Applications Using Artificial Intelligence",

            category: "vibe-coding",

            excerpt:
                "A practical exploration of AI-assisted development workflows, from initial ideas to functional applications.",

            image: "../assets/images/blog/ai-development.webp",

            featured: true,

            date: null,

            preview: true,

            tags: [
                "CodexMaster",
                "MasterSuite",
                "AI",
                "development"
            ],

            sections: [

                {
                    heading: "Start with the problem",

                    paragraphs: [

                        "A useful application begins with a problem worth solving. Before selecting frameworks or generating code, define the intended user, the desired outcome and the smallest meaningful version of the product."

                    ]
                },

                {
                    heading: "Turn ideas into requirements",

                    paragraphs: [

                        "AI-assisted development works better when requirements are specific. Define the screens, data, interactions, expected behaviour and failure conditions.",

                        "A clear specification provides a foundation for evaluating whether the generated application actually does what it is supposed to do."

                    ]
                },

                {
                    heading: "Build, test and refine",

                    paragraphs: [

                        "Development is an iterative process. Implement a functional slice, test it, identify weaknesses and improve the implementation.",

                        "Generated code should be reviewed rather than accepted automatically. Independent review, automated tests and realistic usage scenarios help expose problems."

                    ]
                },

                {
                    heading: "Maintain ownership of the process",

                    paragraphs: [

                        "AI is a powerful collaborator, but the creator remains responsible for product decisions and the quality of the final result.",

                        "The goal is not simply to generate more code. It is to build something useful, understandable and maintainable."

                    ]
                }

            ]

        },


        {

            id: "seo-rules-changing",

            title:
                "SEO Isn't Dead. But the Rules Are Changing.",

            category: "seo-aeo",

            excerpt:
                "Understanding search visibility in an increasingly AI-powered information landscape.",

            image: "../assets/images/blog/seo-aeo.webp",

            featured: true,

            date: null,

            preview: true,

            tags: [
                "SEO",
                "AEO",
                "marketing",
                "GrowthMaster"
            ],

            sections: [

                {
                    heading: "The evolution of discovery",

                    paragraphs: [

                        "Traditional search engines help people discover relevant web pages. AI-powered answer engines increasingly attempt to provide useful answers directly.",

                        "These experiences are different, but both depend on access to understandable and trustworthy information."

                    ]
                },

                {
                    heading: "What is answer engine optimization?",

                    paragraphs: [

                        "Answer engine optimization focuses on making information easier for answer-oriented systems to understand, interpret and potentially reference.",

                        "Clear explanations, meaningful headings, accurate information and useful supporting context can help make content more accessible to both people and machines."

                    ]
                },

                {
                    heading: "SEO still matters",

                    paragraphs: [

                        "Technical accessibility, crawlable content, sensible site architecture and relevant information remain important foundations.",

                        "AEO should complement those foundations rather than replace them."

                    ]
                },

                {
                    heading: "Build for people first",

                    paragraphs: [

                        "The most sustainable approach is to create genuinely useful content. Answer questions directly, demonstrate relevant expertise and make important information easy to find.",

                        "No optimization technique can guarantee inclusion in an AI-generated answer or a particular search ranking."

                    ]
                }

            ]

        },


        {

            id: "wordpress-plugin-overload",

            title:
                "The Problem With WordPress Plugin Overload",

            category: "wordpress",

            excerpt:
                "Why adding more plugins doesn't necessarily create a better website.",

            image: "../assets/images/blog/plugin-overload.webp",

            featured: false,

            date: null,

            preview: true,

            tags: [
                "WordPress",
                "WooCommerce",
                "QuickWoo",
                "Multirow Product Creator"
            ],

            sections: [

                {
                    heading: "The power of an extensible platform",

                    paragraphs: [

                        "WordPress plugins allow website owners to introduce new functionality without rebuilding an entire website.",

                        "That flexibility is one of the platform's strengths, but it also creates decisions about complexity, compatibility and maintenance."

                    ]
                },

                {
                    heading: "Every dependency has a cost",

                    paragraphs: [

                        "Each plugin introduces another component that may require updates, configuration, compatibility testing and ongoing support.",

                        "The number of plugins alone is not a reliable measure of website quality. What matters is whether each component is necessary, well maintained and appropriate for the job."

                    ]
                },

                {
                    heading: "Purpose-built solutions",

                    paragraphs: [

                        "Specialized tools can simplify workflows when they address a well-defined problem without introducing unnecessary functionality.",

                        "That is the philosophy behind developing focused WooCommerce extensions and administrative tools."

                    ]
                }

            ]

        },


        {

            id: "independent-digital-ecosystem",

            title:
                "Building an Entire Digital Ecosystem as an Independent Creator",

            category: "entrepreneurship",

            excerpt:
                "Exploring the ambition and challenges behind a growing portfolio of interconnected digital products.",

            image: "../assets/images/blog/digital-ecosystem.webp",

            featured: false,

            date: null,

            preview: true,

            tags: [
                "MasterSuite",
                "GrowthMaster",
                "CodexMaster",
                "Myra",
                "Badehaus X",
                "AvatarMaster"
            ],

            sections: [

                {
                    heading: "Beyond a single product",

                    paragraphs: [

                        "Building one useful application is already a substantial challenge. Building several introduces an entirely different set of questions about priorities, shared infrastructure and long-term maintenance."

                    ]
                },

                {
                    heading: "Find the connections",

                    paragraphs: [

                        "A portfolio becomes more valuable when its products complement one another. Shared design principles, reusable components and connected workflows can reduce duplication."

                    ]
                },

                {
                    heading: "The danger of building everything",

                    paragraphs: [

                        "Ambition is useful, but unlimited scope is not. Every new feature competes for development time, testing effort and attention.",

                        "A sustainable ecosystem needs clear priorities and a realistic understanding of which products are ready for real users."

                    ]
                }

            ]

        },


        {

            id: "accessible-landing-pages",

            title:
                "Why I Started Offering $100 Landing Pages",

            category: "web-development",

            excerpt:
                "Exploring a more accessible approach to professional websites for independent businesses.",

            image: "../assets/images/blog/landing-pages.webp",

            featured: false,

            date: null,

            preview: true,

            tags: [
                "web design",
                "small business",
                "landing pages"
            ],

            sections: [

                {
                    heading: "A simpler starting point",

                    paragraphs: [

                        "Not every business needs a large, complicated website. Sometimes the most useful starting point is a focused page that clearly explains what the business offers and how customers can get in touch."

                    ]
                },

                {
                    heading: "Clarity over complexity",

                    paragraphs: [

                        "An effective landing page should communicate its purpose quickly, work well on mobile devices and provide a clear next action.",

                        "Good typography, thoughtful layout and relevant information often matter more than adding another feature."

                    ]
                },

                {
                    heading: "Room to grow",

                    paragraphs: [

                        "A single-page website can provide a starting point for a larger digital presence as the business develops.",

                        "The objective is to match the website to the business's current needs rather than selling complexity for its own sake."

                    ]
                }

            ]

        }

    ];


    /* =====================================================
       UTILITIES
    ===================================================== */

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const $$ = (selector, root = document) =>
        [...root.querySelectorAll(selector)];

    const motion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const escapeHTML = value =>
        String(value ?? "").replace(/[&<>"']/g, char => ({

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        })[char]);

    const plainText = value => {

        const doc = new DOMParser().parseFromString(
            String(value ?? ""),
            "text/html"
        );

        return doc.body.textContent || "";

    };

    const safeURL = value => {

        try {

            const url = new URL(
                value,
                window.location.href
            );

            return ["http:", "https:"].includes(url.protocol)
                ? url.href
                : "";

        } catch {

            return "";

        }

    };

    function readStorage(key, fallback) {

        try {

            const value = localStorage.getItem(
                `rcb-${key}`
            );

            return value === null
                ? fallback
                : JSON.parse(value);

        } catch {

            return fallback;

        }

    }

    function writeStorage(key, value) {

        try {

            localStorage.setItem(
                `rcb-${key}`,
                JSON.stringify(value)
            );

        } catch {

            // Continue without persistent storage.

        }

    }

    function getTopic(id) {

        return TOPICS.find(topic => topic.id === id) || {

            id: "other",
            name: "Other",
            color: "#d49563",
            icon: "✳"

        };

    }

    function readingTime(article) {

        const text = article.sections
            ? article.sections.map(section =>

                section.heading + " " +
                section.paragraphs.join(" ")

            ).join(" ")
            : article.contentText || article.excerpt;

        const words = text.trim().split(/\s+/).filter(Boolean);

        return Math.max(1, Math.ceil(words.length / 220));

    }

    function formatDate(date) {

        if (!date) {
            return "Editorial preview";
        }

        const parsed = new Date(date);

        if (Number.isNaN(parsed.getTime())) {
            return "";
        }

        return new Intl.DateTimeFormat("en-CA", {

            year: "numeric",
            month: "short",
            day: "numeric"

        }).format(parsed);

    }

    function scrollToElement(id) {

        document.getElementById(id)?.scrollIntoView({

            behavior: motion.matches ? "auto" : "smooth",

            block: "start"

        });

    }


    /* =====================================================
       WORDPRESS CONNECTION

       Published articles link to their actual WordPress pages.
       The local reader is used for editorial previews.
    ===================================================== */

    async function loadWordPressArticles() {

        const articles = [];

        let page = 1;

        let totalPages = 1;

        do {

            const url = new URL(
                CONFIG.wordpressEndpoint,
                window.location.origin
            );

            url.searchParams.set("per_page", "100");
            url.searchParams.set("page", String(page));
            url.searchParams.set("_embed", "1");
            url.searchParams.set("status", "publish");

            const response = await fetch(url, {

                headers: {
                    Accept: "application/json"
                }

            });

            if (!response.ok) {

                throw new Error(
                    "WordPress articles could not be retrieved."
                );

            }

            const posts = await response.json();

            if (!Array.isArray(posts)) {

                throw new Error("Invalid WordPress response.");

            }

            totalPages = Math.min(

                Number(response.headers.get("X-WP-TotalPages")) || 1,

                50

            );

            posts.forEach(post => {

                const terms = (
                    post._embedded?.["wp:term"] || []
                ).flat();

                const topic = TOPICS.find(item =>

                    terms.some(term =>

                        term.slug === item.id ||

                        term.name?.toLowerCase() ===
                        item.name.toLowerCase()

                    )

                );

                const image = post._embedded?.[
                    "wp:featuredmedia"
                ]?.[0]?.source_url || "";

                articles.push({

                    id: `wp-${post.id}`,

                    title: plainText(post.title?.rendered),

                    excerpt: plainText(post.excerpt?.rendered),

                    contentText: plainText(post.content?.rendered),

                    category: topic?.id || "other",

                    image: safeURL(image),

                    date: post.date,

                    featured: Boolean(post.sticky),

                    preview: false,

                    url: safeURL(post.link),

                    tags: terms.map(term => term.name)

                });

            });

            page++;

        } while (page <= totalPages);

        return articles.filter(article => article.url);

    }

    async function loadStaticArticles() {

        const sources = [
            ["/blog/ai-unlocked/index.json", "ai"],
            ["/blog/projects-and-tools/index.json", "projects"],
            ["/blog/podcast/episodes.json", "ai"]
        ];

        const loaded = [];

        for (const [source, fallbackCategory] of sources) {

            try {

                const response = await fetch(source, {
                    headers: { Accept: "application/json" }
                });

                if (!response.ok) continue;

                const records = await response.json();

                if (!Array.isArray(records)) continue;

                records.forEach((record, index) => {

                    const title = record.title || record.name;

                    if (!title || (!record.url && !record.slug)) return;

                    const url = record.url ||
                        `${source.replace(/\/index\.json$/, "")}/${record.slug}/`;

                    loaded.push({
                        id: `static-${fallbackCategory}-${record.slug || index}`,
                        title,
                        excerpt: record.description ||
                            `Explore ${title} in The Journal.`,
                        contentText: record.description || title,
                        category: fallbackCategory,
                        image: record.image || "",
                        date: record.date || null,
                        featured: false,
                        preview: false,
                        url: safeURL(url),
                        tags: [fallbackCategory, "AI", "Robbie Calvin"]
                    });

                });

            } catch (error) {

                console.warn("Static Journal index unavailable:", source);

            }

        }

        return loaded;

    }


    /* =====================================================
       MAIN APPLICATION
    ===================================================== */

    async function initialize() {

        const root = $("#rc-blog");

        if (!root || root.dataset.initialized) {
            return;
        }

        root.dataset.initialized = "true";

        let articles = CONFIG.showEditorialPreviews
            ? PREVIEW_ARTICLES.slice()
            : [];

        const storedBookmarks = readStorage("bookmarks", []);

        const storedRecent = readStorage("recent", []);

        const state = {

            category: "all",

            query: "",

            sort: "newest",

            bookmarksOnly: false,

            view: readStorage("view", "grid") === "list"
                ? "list"
                : "grid",

            bookmarks: new Set(
                Array.isArray(storedBookmarks)
                    ? storedBookmarks
                    : []
            ),

            recent: Array.isArray(storedRecent)
                ? storedRecent
                : [],

            limit: CONFIG.articlesPerPage,

            featuredIndex: 0,

            currentArticle: null,

            readerTheme: readStorage("reader-theme", "dark"),

            fontSize: Math.max(
                16,
                Math.min(
                    25,
                    Number(readStorage("font-size", 19)) || 19
                )
            )

        };

        const reader = $("#rcb-reader");

        const readerScroll = $("#rcb-reader-scroll");

        let previousFocus = null;

        let previousOverflow = "";

        let toastTimer = null;


        function toast(message) {

            const element = $("#rcb-toast");

            clearTimeout(toastTimer);

            element.textContent = message;

            element.hidden = false;

            toastTimer = setTimeout(() => {

                element.hidden = true;

            }, 3200);

        }


        /* ARTICLE ARTWORK */

        function createCover(article) {

            const topic = getTopic(article.category);

            const cover = document.createElement("div");

            cover.className = "rcb-cover";

            cover.style.setProperty(
                "--cover-accent",
                topic.color
            );

            cover.innerHTML = `

                <div class="rcb-cover-orbit"></div>
                <div class="rcb-cover-orbit"></div>

                <span class="rcb-cover-symbol">
                    ${escapeHTML(topic.icon)}
                </span>

                <span class="rcb-cover-label">
                    RC. / THE JOURNAL
                </span>

            `;

            if (article.image) {

                const image = document.createElement("img");

                image.alt = "";

                image.loading = "lazy";

                image.decoding = "async";

                image.addEventListener("error", () => {

                    image.remove();

                }, { once: true });

                image.src = safeURL(article.image);

                cover.appendChild(image);

            }

            return cover;

        }


        /* ARTICLE CARDS */

        function createCard(article) {

            const topic = getTopic(article.category);

            const card = document.createElement("article");

            card.className = "rcb-article-card";

            card.style.setProperty(
                "--card-accent",
                topic.color
            );

            const saved = state.bookmarks.has(article.id);

            const titleControl = article.url

                ? `<a class="rcb-card-title"
                      href="${escapeHTML(article.url)}">
                      ${escapeHTML(article.title)}
                   </a>`

                : `<button class="rcb-card-title"
                           type="button"
                           data-open-article="${escapeHTML(article.id)}">
                       ${escapeHTML(article.title)}
                   </button>`;

            card.innerHTML = `

                <div class="rcb-card-body">

                    <div class="rcb-card-category">
                        ${escapeHTML(topic.name)}
                    </div>

                    ${article.preview
                        ? '<span class="rcb-preview-label">Editorial preview</span>'
                        : ""}

                    <h3>${titleControl}</h3>

                    <p>${escapeHTML(article.excerpt)}</p>

                    <div class="rcb-card-footer">

                        <div class="rcb-article-meta">

                            <span>
                                ${escapeHTML(formatDate(article.date))}
                            </span>

                            <span class="rcb-meta-separator">·</span>

                            <span>
                                ${readingTime(article)} min read
                            </span>

                        </div>

                        <button type="button"
                                class="rcb-icon-button"
                                data-bookmark="${escapeHTML(article.id)}"
                                aria-label="${saved ? "Remove bookmark" : "Save article"}"
                                aria-pressed="${saved}">
                            ${saved ? "♥" : "♡"}
                        </button>

                    </div>

                </div>

            `;

            const coverLink = document.createElement(
                article.url ? "a" : "button"
            );

            coverLink.className = "rcb-card-cover";

            coverLink.setAttribute(
                "aria-label",
                `Read ${article.title}`
            );

            if (article.url) {

                coverLink.href = article.url;

            } else {

                coverLink.type = "button";

                coverLink.dataset.openArticle = article.id;

            }

            coverLink.appendChild(createCover(article));

            card.prepend(coverLink);

            return card;

        }


        /* FEATURED CAROUSEL */

        function getFeatured() {

            const selected = articles.filter(
                article => article.featured
            );

            return (

                selected.length
                    ? selected
                    : articles

            ).slice(0, CONFIG.featuredCount);

        }

        function renderFeatured() {

            const featured = getFeatured();

            const container = $("#rcb-featured");

            const pagination = $("#rcb-featured-pagination");

            const previous = $("#rcb-featured-prev");

            const next = $("#rcb-featured-next");

            container.replaceChildren();

            pagination.replaceChildren();

            previous.disabled = featured.length <= 1;

            next.disabled = featured.length <= 1;

            if (!featured.length) {

                container.innerHTML = `
                    <p class="rcb-loading">
                        Featured articles will appear here
                        when the Journal is published.
                    </p>
                `;

                return;

            }

            state.featuredIndex = (

                state.featuredIndex + featured.length

            ) % featured.length;

            const article = featured[state.featuredIndex];

            const topic = getTopic(article.category);

            const card = document.createElement("article");

            card.className = "rcb-featured-card";

            const content = document.createElement("div");

            content.className = "rcb-featured-content";

            const action = article.url

                ? `<a class="rcb-button rcb-primary"
                      href="${escapeHTML(article.url)}">
                       Read Article ↗
                   </a>`

                : `<button class="rcb-button rcb-primary"
                           type="button"
                           data-open-article="${escapeHTML(article.id)}">
                       Read Preview ↗
                   </button>`;

            content.innerHTML = `

                <span class="rcb-eyebrow">
                    ${escapeHTML(topic.name)} / Featured
                </span>

                ${article.preview
                    ? '<span class="rcb-preview-label">Editorial preview</span>'
                    : ""}

                <h3>${escapeHTML(article.title)}</h3>

                <p>${escapeHTML(article.excerpt)}</p>

                <div class="rcb-article-meta">

                    <span>${escapeHTML(CONFIG.author)}</span>

                    <span class="rcb-meta-separator">·</span>

                    <span>${readingTime(article)} min read</span>

                </div>

                <div class="rcb-actions">
                    ${action}
                </div>

            `;

            card.append(createCover(article), content);

            container.appendChild(card);

            featured.forEach((item, index) => {

                const button = document.createElement("button");

                button.type = "button";

                button.classList.toggle(
                    "rcb-active",
                    index === state.featuredIndex
                );

                button.setAttribute(
                    "aria-label",
                    `Show featured article ${index + 1}`
                );

                button.setAttribute(
                    "aria-current",
                    index === state.featuredIndex
                        ? "true"
                        : "false"
                );

                button.addEventListener("click", () => {

                    state.featuredIndex = index;

                    renderFeatured();

                    pagination.children[index]?.focus();

                });

                pagination.appendChild(button);

            });

            if (!motion.matches && card.animate) {

                card.animate([

                    { opacity: .3, transform: "translateY(8px)" },

                    { opacity: 1, transform: "translateY(0)" }

                ], {

                    duration: 400,

                    easing: "ease-out"

                });

            }

        }


        /* TOPIC DIRECTORY */

        function renderTopics() {

            const grid = $("#rcb-topic-grid");

            grid.replaceChildren();

            TOPICS
                .filter(topic => articles.some(article =>
                    article.category === topic.id
                ))
                .forEach(topic => {

                const count = articles.filter(

                    article => article.category === topic.id

                ).length;

                const card = document.createElement("button");

                card.type = "button";

                card.className = "rcb-topic-card";

                card.style.setProperty(
                    "--topic-accent",
                    topic.color
                );

                card.innerHTML = `

                    <div class="rcb-topic-icon">
                        ${escapeHTML(topic.icon)}
                    </div>

                    <h3>${escapeHTML(topic.name)}</h3>

                    <p>${escapeHTML(topic.description)}</p>

                    <span class="rcb-topic-count">
                        ${count} ${count === 1 ? "article" : "articles"} ↗
                    </span>

                `;

                card.addEventListener("click", () => {

                    state.category = topic.id;

                    state.query = "";

                    state.bookmarksOnly = false;

                    state.limit = CONFIG.articlesPerPage;

                    synchronizeControls();

                    renderArticles();

                    scrollToElement("journal-articles");

                });

                grid.appendChild(card);

            });

        }


        /* SEARCH AND FILTERING */

        function getFilteredArticles() {

            const terms = state.query

                .trim()

                .toLowerCase()

                .split(/\s+/)

                .filter(Boolean);

            const result = articles.filter(article => {

                const categoryMatches =

                    state.category === "all" ||

                    article.category === state.category;

                const bookmarkMatches =

                    !state.bookmarksOnly ||

                    state.bookmarks.has(article.id);

                const searchable = [

                    article.title,

                    article.excerpt,

                    getTopic(article.category).name,

                    ...(article.tags || [])

                ].join(" ").toLowerCase();

                return (

                    categoryMatches &&

                    bookmarkMatches &&

                    terms.every(term => searchable.includes(term))

                );

            });

            const timestamp = article =>
                Date.parse(article.date || "") || 0;

            result.sort((a, b) => {

                switch (state.sort) {

                    case "oldest":

                        return timestamp(a) - timestamp(b);

                    case "shortest":

                        return readingTime(a) - readingTime(b);

                    case "longest":

                        return readingTime(b) - readingTime(a);

                    case "title":

                        return a.title.localeCompare(b.title);

                    default:

                        return timestamp(b) - timestamp(a);

                }

            });

            return result;

        }

        function renderFilters() {

            const container = $("#rcb-category-filters");

            container.replaceChildren();

            const categories = [

                { id: "all", name: "All Articles" },

                ...TOPICS.filter(topic => articles.some(article =>
                    article.category === topic.id
                ))

            ];

            if (articles.some(article => article.category === "other")) {

                categories.push({
                    id: "other",
                    name: "Other"
                });

            }

            categories.forEach(category => {

                const button = document.createElement("button");

                button.type = "button";

                button.className = "rcb-filter";

                button.textContent = category.name;

                button.dataset.category = category.id;

                button.addEventListener("click", () => {

                    state.category = category.id;

                    state.limit = CONFIG.articlesPerPage;

                    synchronizeControls();

                    renderArticles();

                });

                container.appendChild(button);

            });

        }

        function synchronizeControls() {

            $("#rcb-search").value = state.query;

            $("#rcb-sort").value = state.sort;

            $("#rcb-grid-view").classList.toggle(
                "rcb-active",
                state.view === "grid"
            );

            $("#rcb-list-view").classList.toggle(
                "rcb-active",
                state.view === "list"
            );

            $("#rcb-grid-view").setAttribute(
                "aria-pressed",
                String(state.view === "grid")
            );

            $("#rcb-list-view").setAttribute(
                "aria-pressed",
                String(state.view === "list")
            );

            $("#rcb-bookmarks-filter").setAttribute(
                "aria-pressed",
                String(state.bookmarksOnly)
            );

            $$(".rcb-filter", root).forEach(button => {

                const active =
                    button.dataset.category === state.category;

                button.classList.toggle("rcb-active", active);

                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

        }

        function renderArticles() {

            const grid = $("#rcb-article-grid");

            const filtered = getFilteredArticles();

            const visible = filtered.slice(0, state.limit);

            grid.classList.toggle(
                "rcb-list-layout",
                state.view === "list"
            );

            grid.replaceChildren();

            visible.forEach(article => {

                grid.appendChild(createCard(article));

            });

            $("#rcb-result-count").textContent =

                `Showing ${visible.length} of ${filtered.length} ` +

                `${filtered.length === 1 ? "article" : "articles"}`;

            $("#rcb-empty-state").hidden =
                filtered.length > 0;

            $("#rcb-load-more").hidden =
                visible.length >= filtered.length;

            $("#rcb-clear-filters").hidden = !(

                state.query ||

                state.category !== "all" ||

                state.bookmarksOnly

            );

        }

        function resetFilters() {

            state.category = "all";

            state.query = "";

            state.bookmarksOnly = false;

            state.limit = CONFIG.articlesPerPage;

            synchronizeControls();

            renderArticles();

        }


        /* BOOKMARKS */

        function toggleBookmark(id) {

            if (state.bookmarks.has(id)) {

                state.bookmarks.delete(id);

                toast("Article removed from your reading list.");

            } else {

                state.bookmarks.add(id);

                toast("Article saved to your reading list.");

            }

            writeStorage(
                "bookmarks",
                [...state.bookmarks]
            );

            $$("[data-bookmark]", root).forEach(button => {

                const saved = state.bookmarks.has(
                    button.dataset.bookmark
                );

                button.textContent = saved ? "♥" : "♡";

                button.setAttribute(
                    "aria-pressed",
                    String(saved)
                );

                button.setAttribute(
                    "aria-label",
                    saved ? "Remove bookmark" : "Save article"
                );

            });

            if (state.bookmarksOnly) {

                renderArticles();

            }

            synchronizeReaderBookmark();

        }

        function synchronizeReaderBookmark() {

            const button = $("#rcb-reader-bookmark");

            const saved = state.currentArticle &&

                state.bookmarks.has(state.currentArticle.id);

            button.textContent = saved ? "♥" : "♡";

            button.setAttribute(
                "aria-pressed",
                String(Boolean(saved))
            );

        }


        /* RECENTLY VIEWED */

        function recordRecent(id) {

            state.recent = [

                id,

                ...state.recent.filter(item => item !== id)

            ].slice(0, 6);

            writeStorage("recent", state.recent);

            renderRecent();

        }

        function renderRecent() {

            const recent = state.recent

                .map(id => articles.find(article => article.id === id))

                .filter(Boolean)

                .slice(0, 3);

            const section = $("#journal-recent");

            const grid = $("#rcb-recent-grid");

            section.hidden = !recent.length;

            grid.replaceChildren();

            recent.forEach(article => {

                grid.appendChild(createCard(article));

            });

        }


        /* PROJECT DIARIES */

        function renderProjects() {

            const grid = $("#rcb-project-grid");

            grid.replaceChildren();

            PROJECTS.forEach((project, index) => {

                const card = document.createElement("article");

                card.className = "rcb-project-card";

                card.style.setProperty(
                    "--project-accent",
                    project.color
                );

                card.innerHTML = `

                    <div class="rcb-project-index">
                        BUILD / ${String(index + 1).padStart(2, "0")}
                    </div>

                    <h3>${escapeHTML(project.name)}</h3>

                    <p>${escapeHTML(project.description)}</p>

                    <button class="rcb-text-button"
                            type="button">
                        Explore related articles ↗
                    </button>

                `;

                $("button", card).addEventListener("click", () => {

                    state.category = "all";

                    state.query = project.name;

                    state.bookmarksOnly = false;

                    state.limit = CONFIG.articlesPerPage;

                    synchronizeControls();

                    renderArticles();

                    scrollToElement("journal-articles");

                });

                grid.appendChild(card);

            });

        }


        /* ARTICLE READER */

        function applyReaderPreferences() {

            reader.classList.toggle(
                "rcb-light",
                state.readerTheme === "light"
            );

            reader.style.setProperty(
                "--reader-font",
                `${state.fontSize}px`
            );

            $("#rcb-reader-theme").textContent =

                state.readerTheme === "light" ? "☾" : "☀";

        }

        function renderTableOfContents() {

            const toc = $("#rcb-reader-toc");

            const headings = $$(
                "h2, h3",
                $("#rcb-reader-content")
            );

            toc.replaceChildren();

            headings.forEach((heading, index) => {

                heading.id = `rcb-heading-${index}`;

                const button = document.createElement("button");

                button.type = "button";

                button.textContent =

                    `${String(index + 1).padStart(2, "0")}. ` +

                    heading.textContent;

                button.dataset.heading = heading.id;

                button.addEventListener("click", () => {

                    heading.scrollIntoView({

                        behavior: motion.matches
                            ? "auto"
                            : "smooth",

                        block: "start"

                    });

                });

                toc.appendChild(button);

            });

        }

        function renderRelated(article) {

            const related = articles

                .filter(item => item.id !== article.id)

                .sort((a, b) => {

                    const score = item => {

                        let result = item.category === article.category
                            ? 5
                            : 0;

                        result += (item.tags || []).filter(tag =>

                            (article.tags || []).includes(tag)

                        ).length;

                        return result;

                    };

                    return score(b) - score(a);

                })

                .slice(0, 3);

            const grid = $("#rcb-related-grid");

            grid.replaceChildren();

            related.forEach(item => {

                grid.appendChild(createCard(item));

            });

        }

        function openArticle(id, trigger = null) {

            const article = articles.find(item => item.id === id);

            if (!article) {
                return;
            }

            recordRecent(id);

            if (article.url) {

                window.location.href = article.url;

                return;

            }

            if (typeof reader.showModal !== "function") {

                toast("Your browser does not support the article reader.");

                return;

            }

            state.currentArticle = article;

            const topic = getTopic(article.category);

            $("#rcb-reader-title").textContent = article.title;

            $("#rcb-reader-category").textContent = topic.name;

            $("#rcb-reader-excerpt").textContent = article.excerpt;

            $("#rcb-reader-meta").innerHTML = `

                <img src="${escapeHTML(CONFIG.authorImage)}"
                     alt="">

                <span>

                    ${escapeHTML(CONFIG.author)}<br>

                    ${escapeHTML(formatDate(article.date))}

                    · ${readingTime(article)} min read

                </span>

            `;

            $("#rcb-reader-cover").replaceChildren(
                createCover(article)
            );

            const content = $("#rcb-reader-content");

            content.replaceChildren();

            if (article.preview) {

                const note = document.createElement("blockquote");

                note.textContent =

                    "Editorial preview. This draft is provided " +

                    "to demonstrate the Journal reading experience " +

                    "and has not been finalized for publication.";

                content.appendChild(note);

            }

            (article.sections || []).forEach(section => {

                const heading = document.createElement("h2");

                heading.textContent = section.heading;

                content.appendChild(heading);

                section.paragraphs.forEach(paragraph => {

                    const element = document.createElement("p");

                    element.textContent = paragraph;

                    content.appendChild(element);

                });

            });

            renderTableOfContents();

            renderRelated(article);

            applyReaderPreferences();

            synchronizeReaderBookmark();

            if (!reader.open) {

                previousFocus = trigger || document.activeElement;

                previousOverflow = document.body.style.overflow;

                reader.showModal();

                document.body.style.overflow = "hidden";

            }

            readerScroll.scrollTop = 0;

            $("#rcb-reading-progress-fill").style.width = "0%";

            $("#rcb-reader-close").focus();

            const url = new URL(window.location.href);

            url.searchParams.set("article", article.id);

            history.replaceState(null, "", url);

        }

        function closeArticle() {

            if (reader.open) {
                reader.close();
            }

        }

        reader.addEventListener("close", () => {

            document.body.style.overflow = previousOverflow;

            state.currentArticle = null;

            const url = new URL(window.location.href);

            url.searchParams.delete("article");

            history.replaceState(null, "", url);

            previousFocus?.focus({ preventScroll: true });

        });

        readerScroll.addEventListener("scroll", () => {

            const total =

                readerScroll.scrollHeight -

                readerScroll.clientHeight;

            const progress = total > 0

                ? readerScroll.scrollTop / total

                : 0;

            $("#rcb-reading-progress-fill").style.width =

                `${Math.min(100, progress * 100)}%`;

            const headings = $$(
                "h2, h3",
                $("#rcb-reader-content")
            );

            const boundary = readerScroll
                .getBoundingClientRect().top + 100;

            let active = headings[0]?.id;

            headings.forEach(heading => {

                if (heading.getBoundingClientRect().top <= boundary) {

                    active = heading.id;

                }

            });

            $$("[data-heading]", reader).forEach(button => {

                button.classList.toggle(
                    "rcb-active",
                    button.dataset.heading === active
                );

            });

        }, { passive: true });


        /* SHARE */

        async function shareArticle() {

            if (!state.currentArticle) {
                return;
            }

            const url = new URL(window.location.href);

            url.searchParams.set(
                "article",
                state.currentArticle.id
            );

            try {

                if (navigator.share) {

                    await navigator.share({

                        title: state.currentArticle.title,

                        text: state.currentArticle.excerpt,

                        url: url.href

                    });

                    return;

                }

                if (navigator.clipboard) {

                    await navigator.clipboard.writeText(url.href);

                    // Native alert remains visible above modal.
                    alert("Article link copied.");

                    return;

                }

                window.prompt("Copy this article link:", url.href);

            } catch (error) {

                if (error.name !== "AbortError") {

                    window.prompt(
                        "Copy this article link:",
                        url.href
                    );

                }

            }

        }


        /* EVENT HANDLERS */

        root.addEventListener("click", event => {

            const open = event.target.closest(
                "[data-open-article]"
            );

            if (open) {

                openArticle(
                    open.dataset.openArticle,
                    open
                );

                return;

            }

            const bookmark = event.target.closest(
                "[data-bookmark]"
            );

            if (bookmark) {

                toggleBookmark(bookmark.dataset.bookmark);

            }

        });

        $("#rcb-featured-prev").addEventListener("click", () => {

            state.featuredIndex--;

            renderFeatured();

        });

        $("#rcb-featured-next").addEventListener("click", () => {

            state.featuredIndex++;

            renderFeatured();

        });

        $("#rcb-search").addEventListener("input", event => {

            state.query = event.target.value;

            state.limit = CONFIG.articlesPerPage;

            renderArticles();

        });

        $("#rcb-sort").addEventListener("change", event => {

            state.sort = event.target.value;

            renderArticles();

        });

        $("#rcb-grid-view").addEventListener("click", () => {

            state.view = "grid";

            writeStorage("view", state.view);

            synchronizeControls();

            renderArticles();

        });

        $("#rcb-list-view").addEventListener("click", () => {

            state.view = "list";

            writeStorage("view", state.view);

            synchronizeControls();

            renderArticles();

        });

        $("#rcb-bookmarks-filter").addEventListener("click", () => {

            state.bookmarksOnly = !state.bookmarksOnly;

            state.limit = CONFIG.articlesPerPage;

            synchronizeControls();

            renderArticles();

        });

        $("#rcb-clear-filters").addEventListener(
            "click",
            resetFilters
        );

        $("#rcb-empty-reset").addEventListener(
            "click",
            resetFilters
        );

        $("#rcb-load-more").addEventListener("click", () => {

            state.limit += CONFIG.articlesPerPage;

            renderArticles();

        });

        $("#rcb-reader-close").addEventListener(
            "click",
            closeArticle
        );

        $("#rcb-reader-bookmark").addEventListener("click", () => {

            if (state.currentArticle) {

                toggleBookmark(state.currentArticle.id);

            }

        });

        $("#rcb-reader-share").addEventListener(
            "click",
            shareArticle
        );

        $("#rcb-reader-theme").addEventListener("click", () => {

            state.readerTheme = state.readerTheme === "light"

                ? "dark"

                : "light";

            writeStorage("reader-theme", state.readerTheme);

            applyReaderPreferences();

        });

        $("#rcb-font-smaller").addEventListener("click", () => {

            state.fontSize = Math.max(16, state.fontSize - 1);

            writeStorage("font-size", state.fontSize);

            applyReaderPreferences();

        });

        $("#rcb-font-larger").addEventListener("click", () => {

            state.fontSize = Math.min(25, state.fontSize + 1);

            writeStorage("font-size", state.fontSize);

            applyReaderPreferences();

        });

        document.addEventListener("keydown", event => {

            const target = event.target;

            if (

                event.key === "/" &&

                !event.ctrlKey &&

                !event.metaKey &&

                !event.altKey &&

                !reader.open &&

                !document.querySelector("dialog[open]") &&

                !document.querySelector(
                    '[role="dialog"][aria-modal="true"]:not([hidden])'
                ) &&

                !target.closest?.(
                    "input,textarea,select,[contenteditable]"
                )

            ) {

                event.preventDefault();

                scrollToElement("journal-articles");

                $("#rcb-search").focus({ preventScroll: true });

            }

        });


        /* INITIAL RENDER */

        function renderAll() {

            renderFeatured();

            renderTopics();

            renderFilters();

            synchronizeControls();

            renderArticles();

            renderProjects();

            renderRecent();

        }

        const staticArticles = await loadStaticArticles();

        articles = [
            ...articles,
            ...staticArticles.filter(staticArticle =>
                !articles.some(article => article.url === staticArticle.url)
            )
        ];

        renderAll();

        initializeNewsletter();

        initializeReveals(root);

        initializeParticles(root);

        initializeEffects(root);


        /* LOAD LIVE WORDPRESS POSTS */

        if (CONFIG.useWordPress) {

            try {

                articles = await loadWordPressArticles();

                state.featuredIndex = 0;

                renderAll();

            } catch (error) {

                console.warn(
                    "Journal WordPress connection:",
                    error.message
                );

                toast(
                    "Live articles are temporarily unavailable."
                );

            }

        }

        const requestedArticle = new URLSearchParams(
            window.location.search
        ).get("article");

        if (requestedArticle) {

            openArticle(requestedArticle);

        }

    }


    /* =====================================================
       NEWSLETTER SUBSCRIPTION

       Brevo credentials belong on the server.
       Never expose an API key in this file.
    ===================================================== */

    function initializeNewsletter() {

        const form = $("#rcb-newsletter-form");

        const button = $("#rcb-subscribe");

        const status = $("#rcb-newsletter-status");

        let sending = false;

        function setStatus(message, type = "") {

            status.textContent = message;

            status.className = type
                ? `rcb-${type}`
                : "";

        }

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (sending || !form.reportValidity()) {
                return;
            }

            const fields = Object.fromEntries(
                new FormData(form)
            );

            if (fields.company_fax) {

                setStatus("Unable to process subscription.", "error");

                return;

            }

            if (!CONFIG.newsletterEndpoint) {

                setStatus(

                    "Newsletter subscriptions are not connected yet. " +

                    "No email address has been submitted.",

                    "error"

                );

                return;

            }

            let endpoint;

            try {

                endpoint = new URL(

                    CONFIG.newsletterEndpoint,

                    window.location.origin

                );

                if (endpoint.origin !== window.location.origin) {

                    throw new Error("Invalid endpoint.");

                }

            } catch {

                setStatus(

                    "The subscription service is unavailable.",

                    "error"

                );

                return;

            }

            sending = true;

            button.disabled = true;

            button.textContent = "Subscribing...";

            setStatus("Submitting your subscription...");

            const controller = new AbortController();

            const timeout = setTimeout(
                () => controller.abort(),
                15000
            );

            try {

                const response = await fetch(endpoint.href, {

                    method: "POST",

                    credentials: "same-origin",

                    headers: {

                        "Content-Type": "application/json",

                        "Accept": "application/json"

                    },

                    body: JSON.stringify({

                        email: fields.email,

                        consent: fields.consent === "yes",

                        source: "the-independent-dispatch"

                    }),

                    signal: controller.signal

                });

                const result = await response.json();

                if (!response.ok || result.success !== true) {

                    throw new Error("Subscription not confirmed.");

                }

                setStatus(

                    result.confirmationRequired

                        ? "Check your inbox to confirm your subscription."

                        : "Welcome to the Independent Dispatch.",

                    "success"

                );

                form.reset();

            } catch {

                setStatus(

                    "Your subscription could not be confirmed. " +

                    "Please try again later.",

                    "error"

                );

            } finally {

                clearTimeout(timeout);

                sending = false;

                button.disabled = false;

                button.textContent = "Join the Dispatch ↗";

            }

        });

    }


    /* =====================================================
       SCROLL REVEALS
    ===================================================== */

    function initializeReveals(root) {

        if (

            motion.matches ||

            !("IntersectionObserver" in window)

        ) {
            return;
        }

        const elements = $$(".rcb-reveal", root);

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("rcb-visible");

                observer.unobserve(entry.target);

            });

        }, {

            threshold: .08

        });

        elements.forEach(element => {

            observer.observe(element);

        });

        root.classList.add("rcb-js");

        motion.addEventListener("change", event => {

            if (event.matches) {

                elements.forEach(element => {

                    element.classList.add("rcb-visible");

                });

                observer.disconnect();

            }

        });

    }


    /* =====================================================
       MAGNETIC BUTTONS AND CURSOR LIGHTING
    ===================================================== */

    function initializeEffects(root) {

        root.addEventListener("pointermove", event => {

            if (!finePointer.matches || motion.matches) {
                return;
            }

            const card = event.target.closest(".rcb-topic-card");

            if (!card) {
                return;
            }

            const bounds = card.getBoundingClientRect();

            card.style.setProperty(

                "--rcb-mx",

                `${event.clientX - bounds.left}px`

            );

            card.style.setProperty(

                "--rcb-my",

                `${event.clientY - bounds.top}px`

            );

        }, { passive: true });

        $$(".rcb-magnetic", root).forEach(button => {

            button.addEventListener("pointermove", event => {

                if (!finePointer.matches || motion.matches) {
                    return;
                }

                const bounds = button.getBoundingClientRect();

                const x = event.clientX -

                    bounds.left - bounds.width / 2;

                const y = event.clientY -

                    bounds.top - bounds.height / 2;

                button.style.transform =

                    `translate(${x * CONFIG.magneticStrength}px,` +

                    `${y * CONFIG.magneticStrength}px)`;

            });

            button.addEventListener("pointerleave", () => {

                button.style.transform = "";

            });

            button.addEventListener("blur", () => {

                button.style.transform = "";

            });

        });

        motion.addEventListener("change", event => {

            if (event.matches) {

                $$(".rcb-magnetic", root).forEach(button => {

                    button.style.transform = "";

                });

            }

        });

        root.addEventListener("click", event => {

            const anchor = event.target.closest('a[href^="#"]');

            if (

                !anchor ||

                event.ctrlKey ||

                event.metaKey ||

                event.shiftKey ||

                event.altKey ||

                event.button !== 0

            ) {
                return;
            }

            const id = anchor.getAttribute("href").slice(1);

            if (!document.getElementById(id)) {
                return;
            }

            event.preventDefault();

            scrollToElement(id);

            const url = new URL(window.location.href);

            url.hash = id;

            history.replaceState(null, "", url);

        });

    }


    /* =====================================================
       COPPER PARTICLE ENGINE
    ===================================================== */

    function initializeParticles(root) {

        const canvas = $("#rcb-particles", root);

        const hero = $(".rcb-hero", root);

        const context = canvas?.getContext("2d");

        if (!canvas || !hero || !context) {
            return;
        }

        let width = 0;

        let height = 0;

        let particles = [];

        let frame = null;

        let lastFrame = 0;

        let visible = true;

        const pointer = {

            x: -10000,

            y: -10000

        };

        function resize() {

            const bounds = hero.getBoundingClientRect();

            width = Math.max(1, bounds.width);

            height = Math.max(1, bounds.height);

            const ratio = Math.min(

                window.devicePixelRatio || 1,

                2,

                Math.sqrt(4000000 / (width * height))

            );

            canvas.width = Math.round(width * ratio);

            canvas.height = Math.round(height * ratio);

            context.setTransform(ratio, 0, 0, ratio, 0, 0);

            particles = Array.from({

                length: width < 700

                    ? CONFIG.mobileParticles

                    : CONFIG.desktopParticles

            }, () => ({

                x: Math.random() * width,

                y: Math.random() * height,

                vx: (Math.random() - .5) * .25,

                vy: (Math.random() - .5) * .25,

                radius: .5 + Math.random() * 1.5,

                opacity: .15 + Math.random() * .4

            }));

            draw(false);

        }

        function draw(update = true) {

            context.clearRect(0, 0, width, height);

            particles.forEach(particle => {

                if (update) {

                    particle.x += particle.vx;

                    particle.y += particle.vy;

                    const dx = particle.x - pointer.x;

                    const dy = particle.y - pointer.y;

                    const distance = Math.hypot(dx, dy);

                    if (distance > 0 && distance < 100) {

                        const force = (100 - distance) / 100;

                        particle.x += dx / distance * force;

                        particle.y += dy / distance * force;

                    }

                    if (particle.x < 0) particle.x = width;

                    if (particle.x > width) particle.x = 0;

                    if (particle.y < 0) particle.y = height;

                    if (particle.y > height) particle.y = 0;

                }

                context.beginPath();

                context.arc(

                    particle.x,

                    particle.y,

                    particle.radius,

                    0,

                    Math.PI * 2

                );

                context.fillStyle =

                    `rgba(212,149,99,${particle.opacity})`;

                context.fill();

            });

            for (let i = 0; i < particles.length; i++) {

                for (let j = i + 1; j < particles.length; j++) {

                    const a = particles[i];

                    const b = particles[j];

                    const distance = Math.hypot(

                        a.x - b.x,

                        a.y - b.y

                    );

                    if (distance > 115) {
                        continue;
                    }

                    context.beginPath();

                    context.moveTo(a.x, a.y);

                    context.lineTo(b.x, b.y);

                    context.strokeStyle =

                        `rgba(212,149,99,${(1-distance/115)*.09})`;

                    context.lineWidth = .6;

                    context.stroke();

                }

            }

        }

        function animate(timestamp) {

            frame = null;

            if (!visible || document.hidden || motion.matches) {
                return;
            }

            if (timestamp - lastFrame >= 33) {

                draw();

                lastFrame = timestamp;

            }

            frame = requestAnimationFrame(animate);

        }

        function synchronize() {

            const active =

                visible &&

                !document.hidden &&

                !motion.matches;

            if (active && frame === null) {

                frame = requestAnimationFrame(animate);

            } else if (!active && frame !== null) {

                cancelAnimationFrame(frame);

                frame = null;

            }

            if (motion.matches) {

                draw(false);

            }

        }

        hero.addEventListener("pointermove", event => {

            if (!finePointer.matches || motion.matches) {
                return;
            }

            const bounds = hero.getBoundingClientRect();

            pointer.x = event.clientX - bounds.left;

            pointer.y = event.clientY - bounds.top;

        }, { passive: true });

        hero.addEventListener("pointerleave", () => {

            pointer.x = -10000;

            pointer.y = -10000;

        });

        if ("ResizeObserver" in window) {

            new ResizeObserver(resize).observe(hero);

        } else {

            window.addEventListener("resize", resize);

        }

        if ("IntersectionObserver" in window) {

            new IntersectionObserver(entries => {

                visible = entries[0].isIntersecting;

                synchronize();

            }).observe(hero);

        }

        document.addEventListener(
            "visibilitychange",
            synchronize
        );

        motion.addEventListener(
            "change",
            synchronize
        );

        resize();

        synchronize();

    }


    /* =====================================================
       INITIALIZATION
    ===================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize,

            { once: true }

        );

    } else {

        initialize();

    }

})();


/* ===== JS: intake/script.js ===== */
(() => {
  "use strict";

  const form = document.querySelector("#intake-form");
  if (!form) return;
  const steps = [...document.querySelectorAll(".intake-step")];
  const progressFill = document.querySelector("#progress-fill");
  const stepLabel = document.querySelector("#step-label");
  const progressPercent = document.querySelector("#progress-percent");
  const nextButton = document.querySelector("#next-button");
  const backButton = document.querySelector("#back-button");
  const liveSummary = document.querySelector("#live-summary");
  const dynamicQuestions = document.querySelector("#dynamic-questions");
  const paymentNote = document.querySelector("#payment-note");
  const reviewSummary = document.querySelector("#review-summary");
  const paymentLabel = document.querySelector("#payment-cta-label");
  const paymentCopy = document.querySelector("#payment-copy");
  const API_ENDPOINT = "https://agyzmgltyyuriajstsmx.supabase.co/functions/v1/service-checkout";
  let currentStep = 1;
  let quoteReference = "";

  const SERVICES = {
    landing: { label: "$100 Landing Page", estimate: 100, payment: "upfront", note: "This focused fixed-price offer is paid upfront before work begins.", question: "What should this page help people do?", choices: ["Understand a service", "Book or enquire", "Sell a product", "Promote a campaign"] },
    wordpress: { label: "WordPress Management", estimate: 499, payment: "deposit", deposit: 150, note: "WordPress builds start with a $150 deposit. Ongoing care is quoted separately and billed monthly.", question: "What do you need most right now?", choices: ["A new WordPress website", "Ongoing maintenance and security", "Content or performance help", "WooCommerce support"] },
    seo: { label: "SEO + AEO", estimate: 299, payment: "deposit", deposit: 99, note: "Strategy projects start with a $99 deposit. Any ongoing monthly work is agreed separately.", question: "Where is visibility most important?", choices: ["Google search", "AI answers and recommendations", "Local search", "A full visibility review"] },
    vibe: { label: "Vibe Coding", estimate: 249, payment: "upfront", note: "Learning and guided-build packages are paid upfront so the first session can be scheduled immediately.", question: "What are you hoping to build or learn?", choices: ["Learn the fundamentals", "Build a website", "Build an application", "Create an automation"] },
    plugin: { label: "Plugin / WooCommerce Work", estimate: 249, payment: "deposit", deposit: 99, note: "Custom plugin and store work starts with a $99 deposit. The final quote follows technical review.", question: "What needs to work better?", choices: ["Product catalogue workflows", "A custom plugin", "WooCommerce operations", "An integration or automation"] },
    custom: { label: "Custom Website or Product", estimate: 1495, payment: "deposit", deposit: 450, note: "Custom projects start with a 30% deposit. The final quote is confirmed after the scope review.", question: "What kind of project is this?", choices: ["A website or redesign", "A software product", "A business system", "Something I’m still defining"] }
  };

  const money = value => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(value);
  const selectedService = () => form.elements.service?.value ? SERVICES[form.elements.service.value] : null;

  function renderQuestions() {
    const service = selectedService();
    if (!service) { dynamicQuestions.innerHTML = ""; return; }
    const previousGoal = form.elements.goal?.value || "";
    document.querySelector("#scope-helper").textContent = `A few focused details about ${service.label.toLowerCase()} will make the estimate more useful.`;
    dynamicQuestions.innerHTML = `<label class="intake-field"><span>${service.question}</span><select name="goal" required><option value="">Choose one</option>${service.choices.map(choice => `<option>${choice}</option>`).join("")}</select></label>`;
    if (previousGoal && service.choices.includes(previousGoal)) form.elements.goal.value = previousGoal;
    paymentNote.textContent = service.note;
  }

  function updateSummary() {
    const service = selectedService();
    if (!service) { liveSummary.innerHTML = "<span>Select a direction to begin.</span>"; return; }
    const goal = form.elements.goal?.value || "Not selected yet";
    liveSummary.innerHTML = `<div class="live-title">${service.label}</div><div class="live-line"><span>Starting scope</span><strong>${money(service.estimate)}</strong></div><div class="live-line"><span>Payment</span><strong>${service.payment === "deposit" ? `${money(service.deposit)} deposit` : "Paid upfront"}</strong></div><div class="live-line"><span>Direction</span><strong>${goal}</strong></div>`;
  }

  function updateProgress() {
    const percent = currentStep / steps.length * 100;
    progressFill.style.width = `${percent}%`;
    stepLabel.textContent = `Step ${currentStep} of ${steps.length}`;
    progressPercent.textContent = `${Math.round(percent)}%`;
    backButton.style.visibility = currentStep === 1 ? "hidden" : "visible";
    nextButton.innerHTML = currentStep === steps.length ? "Review quote <span>→</span>" : "Continue <span>→</span>";
  }

  function showStep(step) {
    currentStep = Math.max(1, Math.min(steps.length, step));
    steps.forEach(item => item.classList.toggle("is-active", Number(item.dataset.step) === currentStep));
    updateProgress();
    updateSummary();
    if (currentStep === steps.length) renderReview();
    window.scrollTo({ top: document.querySelector(".intake-shell").offsetTop - 90, behavior: "smooth" });
  }

  function renderReview() {
    const service = selectedService();
    if (!service) return;
    const total = service.payment === "deposit" ? service.deposit : service.estimate;
    const paymentText = service.payment === "deposit" ? `${money(service.deposit)} deposit now` : `${money(service.estimate)} paid upfront`;
    if (!quoteReference) quoteReference = `RC-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    reviewSummary.innerHTML = `<div class="review-row"><span>Quote reference</span><strong>${quoteReference}</strong></div><div class="review-row"><span>Service</span><strong>${service.label}</strong></div><div class="review-row"><span>Goal</span><strong>${form.elements.goal?.value || "To be confirmed"}</strong></div><div class="review-row"><span>Starting estimate</span><strong>${money(service.estimate)}</strong></div><div class="review-row review-total"><span>Due to begin</span><strong>${money(total)}</strong></div>`;
    paymentLabel.textContent = `${paymentText} — ready for secure Stripe checkout`;
    paymentCopy.textContent = "Your payment will open in Stripe Checkout. Your card details never pass through this site.";
  }

  function validStep() {
    const active = steps[currentStep - 1];
    const required = [...active.querySelectorAll("[required]")];
    for (const field of required) {
      if (!field.checkValidity()) { field.reportValidity(); return false; }
    }
    if (currentStep === 1 && !selectedService()) { alert("Choose the direction that fits best to continue."); return false; }
    return true;
  }

  const requestedService = new URLSearchParams(window.location.search).get("service");
  if (requestedService && SERVICES[requestedService]) {
    const option = form.querySelector(`input[name="service"][value="${requestedService}"]`);
    if (option) {
      option.checked = true;
      renderQuestions();
      updateSummary();
    }
  }

  form.addEventListener("change", event => {
    if (event.target?.name === "service") renderQuestions();
    updateSummary();
  });
  nextButton.addEventListener("click", async () => {
    if (!validStep()) return;
    if (currentStep !== steps.length) return showStep(currentStep + 1);
    nextButton.disabled = true;
    nextButton.innerHTML = "Opening secure checkout…";
    try {
      const serviceKey = form.elements.service.value;
      const service = SERVICES[serviceKey];
      const payload = Object.fromEntries(new FormData(form).entries());
      payload.quote_reference = quoteReference;
      payload.amount_cents = Math.round((service.payment === "deposit" ? service.deposit : service.estimate) * 100);
      payload.currency = "cad";
      const response = await fetch(API_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.url) throw new Error(result.error || "Checkout is temporarily unavailable.");
      window.location.assign(result.url);
    } catch (error) {
      paymentCopy.textContent = error.message || "Checkout is temporarily unavailable. Please try again or contact Robbie.";
      nextButton.disabled = false;
      nextButton.innerHTML = "Try secure checkout <span>→</span>";
    }
  });
  backButton.addEventListener("click", () => showStep(currentStep - 1));
  renderQuestions(); updateProgress(); updateSummary();
})();


/* ===== JS: landingpages/script.js ===== */

"use strict";

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const $$ = (selector, root = document) =>
        [...root.querySelectorAll(selector)];

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia("(pointer: fine)");

    const reducedMotion = () => motionPreference.matches;

    /* =========================================
       CONFIGURATION
       ========================================= */

    const CONFIG = {

        // Add your actual secure form endpoint here.
        // Example: "/wp-json/robbie/v1/project-intake"
        submissionEndpoint: "",

        particleCount: 85,

        magneticStrength: 0.12

    };

    /* =========================================
       FOOTER YEAR
       ========================================= */

    if (!$("#particle-canvas")) return;

    $("#current-year").textContent =
        new Date().getFullYear();

    /* =========================================
       PARTICLE ENGINE
       ========================================= */

    const canvas = $("#particle-canvas");
    const hero = $("#hero");
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrame = null;
    let heroVisible = true;

    const pointer = {
        x: -1000,
        y: -1000
    };

    function resizeCanvas() {

        const rect = hero.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = width < 650
            ? Math.floor(CONFIG.particleCount / 2)
            : CONFIG.particleCount;

        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.4,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            opacity: Math.random() * 0.5 + 0.12
        }));

        if (reducedMotion()) {
            drawParticles(false);
        }

    }

    function drawParticles(animate = true) {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            if (animate) {

                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x < 0) particle.x = width;
                if (particle.x > width) particle.x = 0;
                if (particle.y < 0) particle.y = height;
                if (particle.y > height) particle.y = 0;

                const dx = particle.x - pointer.x;
                const dy = particle.y - pointer.y;
                const distance = Math.hypot(dx, dy);

                if (distance < 100 && distance > 1) {

                    const force = (100 - distance) / 100;

                    particle.x += dx / distance * force * 0.8;
                    particle.y += dy / distance * force * 0.8;

                }

            }

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(196,165,255,${particle.opacity})`;

            ctx.fill();

        });

        // Subtle connections between nearby particles.

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const a = particles[i];
                const b = particles[j];

                const distance = Math.hypot(
                    a.x - b.x,
                    a.y - b.y
                );

                if (distance < 105) {

                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);

                    ctx.strokeStyle =
                        `rgba(196,165,255,${(1 - distance / 105) * 0.08})`;

                    ctx.lineWidth = 0.6;
                    ctx.stroke();

                }

            }

        }

    }

    function animateParticles() {

        animationFrame = null;

        if (!heroVisible || document.hidden || reducedMotion()) {
            return;
        }

        drawParticles(true);

        animationFrame = requestAnimationFrame(animateParticles);

    }

    function syncParticleAnimation() {

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        if (reducedMotion()) {

            drawParticles(false);

        } else if (heroVisible && !document.hidden) {

            animationFrame = requestAnimationFrame(
                animateParticles
            );

        }

    }

    if (ctx) {

        resizeCanvas();

        new ResizeObserver(resizeCanvas).observe(hero);

        new IntersectionObserver(entries => {

            heroVisible = entries[0].isIntersecting;
            syncParticleAnimation();

        }).observe(hero);

        document.addEventListener(
            "visibilitychange",
            syncParticleAnimation
        );

        motionPreference.addEventListener(
            "change",
            syncParticleAnimation
        );

        syncParticleAnimation();

    }

    /* =========================================
       CURSOR LIGHTING
       ========================================= */

    hero.addEventListener("pointermove", event => {

        if (reducedMotion() || !finePointer.matches) return;

        const rect = hero.getBoundingClientRect();

        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;

        hero.style.setProperty(
            "--hero-x",
            `${pointer.x}px`
        );

        hero.style.setProperty(
            "--hero-y",
            `${pointer.y}px`
        );

    });

    hero.addEventListener("pointerleave", () => {

        pointer.x = -1000;
        pointer.y = -1000;

    });

    $$(".glass-card, .pricing-card").forEach(card => {

        card.addEventListener("pointermove", event => {

            if (reducedMotion() || !finePointer.matches) return;

            const rect = card.getBoundingClientRect();

            card.style.setProperty(
                "--mouse-x",
                `${event.clientX - rect.left}px`
            );

            card.style.setProperty(
                "--mouse-y",
                `${event.clientY - rect.top}px`
            );

        });

    });

    /* =========================================
       MAGNETIC BUTTONS
       ========================================= */

    $$(".magnetic").forEach(button => {

        button.addEventListener("pointermove", event => {

            if (reducedMotion() || !finePointer.matches) return;

            const rect = button.getBoundingClientRect();

            const x =
                event.clientX - rect.left - rect.width / 2;

            const y =
                event.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * CONFIG.magneticStrength}px,
                           ${y * CONFIG.magneticStrength}px)`;

        });

        button.addEventListener("pointerleave", () => {

            button.style.transform = "";

        });

    });

    /* =========================================
       BUTTON RIPPLE
       ========================================= */

    $$(".button").forEach(button => {

        button.addEventListener("click", event => {

            if (reducedMotion()) return;

            const rect = button.getBoundingClientRect();

            const ripple = document.createElement("span");

            const size = Math.max(rect.width, rect.height);

            ripple.className = "ripple";

            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;

            const x = event.detail === 0
                ? rect.width / 2
                : event.clientX - rect.left;

            const y = event.detail === 0
                ? rect.height / 2
                : event.clientY - rect.top;

            ripple.style.left = `${x - size / 2}px`;
            ripple.style.top = `${y - size / 2}px`;

            button.appendChild(ripple);

            ripple.addEventListener(
                "animationend",
                () => ripple.remove(),
                { once: true }
            );

        });

    });

    /* =========================================
       SCROLL REVEALS
       ========================================= */

    $$(".stagger-group").forEach(group => {

        $$(".reveal", group).forEach((element, index) => {

            element.style.setProperty(
                "--delay",
                `${index * 85}ms`
            );

        });

    });

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -20px 0px"
    });

    $$(".reveal").forEach(element => {

        revealObserver.observe(element);

    });

    /* =========================================
       SCROLL PROGRESS & STICKY CTA
       ========================================= */

    const scrollProgress = $("#scroll-progress");
    const navigation = $(".navigation");
    const stickyCTA = $("#sticky-cta");
    const timeline = $(".timeline");
    const timelineFill = $("#timeline-fill");
    const intake = $("#intake");

    let scrollPending = false;

    function updateScrollEffects() {

        scrollPending = false;

        const scrollY = window.scrollY;

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = totalHeight > 0
            ? scrollY / totalHeight * 100
            : 0;

        scrollProgress.style.width =
            `${Math.min(100, Math.max(0, progress))}%`;

        navigation.classList.toggle(
            "scrolled",
            scrollY > 30
        );

        const heroBottom =
            hero.getBoundingClientRect().bottom;

        const intakeRect =
            intake.getBoundingClientRect();

        const intakeVisible =
            intakeRect.top < window.innerHeight &&
            intakeRect.bottom > 0;

        const showSticky =
            heroBottom < 0 && !intakeVisible;

        stickyCTA.classList.toggle(
            "visible",
            showSticky
        );

        stickyCTA.inert = !showSticky;

        stickyCTA.setAttribute(
            "aria-hidden",
            String(!showSticky)
        );

        const timelineRect =
            timeline.getBoundingClientRect();

        const timelineProgress =
            (window.innerHeight * 0.65 - timelineRect.top) /
            timelineRect.height;

        timelineFill.style.height =
            `${Math.max(0, Math.min(1, timelineProgress)) * 100}%`;

        // Highlight the active navigation section.

        let currentSection = "";

        $$("main section[id]").forEach(section => {

            const rect = section.getBoundingClientRect();

            if (rect.top <= 150 && rect.bottom > 150) {
                currentSection = section.id;
            }

        });

        $$(".navigation nav a").forEach(link => {

            const active =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    function requestScrollUpdate() {

        if (scrollPending) return;

        scrollPending = true;

        requestAnimationFrame(updateScrollEffects);

    }

    window.addEventListener(
        "scroll",
        requestScrollUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestScrollUpdate
    );

    updateScrollEffects();

    /* =========================================
       MOBILE NAVIGATION
       ========================================= */

    const menuToggle = $(".menu-toggle");
    const navLinks = $("#nav-links");

    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "☰";

    }

    menuToggle.addEventListener("click", () => {

        const open = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        menuToggle.textContent = open ? "✕" : "☰";

    });

    $$("a", navLinks).forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    /* =========================================
       WEBSITE SHOWCASE DATA
       ========================================= */

    const demos = {

        beauty: {

            name: "Studio Noir",
            category: "Beauty & personal care",
            address: "studio-noir.example",
            eyebrow: "THE ART OF PERSONAL STYLE",
            headline: "Confidence looks good on you.",
            description:
                "An elevated grooming experience, designed around you.",
            cta: "Discover Our Services",
            background: "#161412",
            foreground: "#f3e9d8",
            accent: "#c9a66b",
            secondary: "#27231e",
            font: "Georgia, serif",
            number: "01",
            services: [
                "Signature Styling",
                "Personal Grooming",
                "Premium Treatments"
            ]

        },

        trades: {

            name: "Volt & Co.",
            category: "Trades & home services",
            address: "volt-and-co.example",
            eyebrow: "PRECISION. POWER. RELIABILITY.",
            headline: "Built right. Done properly.",
            description:
                "Dependable electrical solutions for homes and businesses.",
            cta: "Request a Quote",
            background: "#101923",
            foreground: "#f1f5f9",
            accent: "#f8c342",
            secondary: "#1e2c3b",
            font: "Arial, sans-serif",
            number: "02",
            services: [
                "Residential Services",
                "Commercial Solutions",
                "Maintenance"
            ]

        },

        restaurant: {

            name: "Ember & Oak",
            category: "Restaurants & cafés",
            address: "ember-and-oak.example",
            eyebrow: "GOOD FOOD. GOOD COMPANY.",
            headline: "Gather around something good.",
            description:
                "Seasonal ingredients, warm hospitality and memorable flavours.",
            cta: "Explore the Menu",
            background: "#342219",
            foreground: "#f6e9d6",
            accent: "#df9863",
            secondary: "#493327",
            font: "Georgia, serif",
            number: "03",
            services: [
                "Seasonal Menu",
                "Craft Beverages",
                "Private Dining"
            ]

        },

        professional: {

            name: "Forma Performance",
            category: "Independent professionals",
            address: "forma-performance.example",
            eyebrow: "BECOME YOUR STRONGEST SELF",
            headline: "Your potential. Unlocked.",
            description:
                "Personalized coaching built around your goals and lifestyle.",
            cta: "Start Your Journey",
            background: "#111b17",
            foreground: "#f2f7ef",
            accent: "#b5ed72",
            secondary: "#203329",
            font: "Arial, sans-serif",
            number: "04",
            services: [
                "Personal Coaching",
                "Training Plans",
                "Lifestyle Support"
            ]

        },

        local: {

            name: "FreshSpace",
            category: "Local businesses",
            address: "freshspace.example",
            eyebrow: "A FRESH START FOR YOUR SPACE",
            headline: "Come home to clean.",
            description:
                "Thoughtful, dependable cleaning for the spaces you love.",
            cta: "Get a Free Estimate",
            background: "#e5f3ef",
            foreground: "#183b35",
            accent: "#267f70",
            secondary: "#cce5dc",
            font: "Arial, sans-serif",
            number: "05",
            services: [
                "Home Cleaning",
                "Office Cleaning",
                "Move-In & Move-Out"
            ]

        },

        creative: {

            name: "Afterimage Studio",
            category: "Creatives & freelancers",
            address: "afterimage.example",
            eyebrow: "INDEPENDENT CREATIVE STUDIO",
            headline: "Make something impossible to ignore.",
            description:
                "Distinctive visual experiences for people who think differently.",
            cta: "Explore Our Work",
            background: "#19112b",
            foreground: "#f8edff",
            accent: "#e0a0ff",
            secondary: "#302044",
            font: "Arial, sans-serif",
            number: "06",
            services: [
                "Visual Identity",
                "Creative Direction",
                "Digital Experiences"
            ]

        }

    };

    /* =========================================
       GENERATE RESPONSIVE DEMO WEBSITES

       Only trusted, predefined demo content is
       used to construct these iframe documents.
       ========================================= */

    function createDemoHTML(demo) {

        return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
    margin: 0;
    background: ${demo.background};
    color: ${demo.foreground};
    font-family: Arial, sans-serif;
}

a {
    color: inherit;
    text-decoration: none;
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    padding: 24px 6%;
    border-bottom: 1px solid ${demo.foreground}18;
}

.brand {
    font-size: 16px;
    font-weight: 800;
    letter-spacing: -1px;
}

.nav-links {
    display: flex;
    gap: 20px;
    font-size: 10px;
    letter-spacing: 1px;
}

.hero {
    position: relative;
    display: grid;
    grid-template-columns: 1.2fr .8fr;
    align-items: center;
    gap: 25px;
    min-height: 350px;
    padding: 55px 6%;
    overflow: hidden;
}

.content {
    position: relative;
    z-index: 2;
}

.eyebrow {
    color: ${demo.accent};
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 2px;
}

h1 {
    font-family: ${demo.font};
    font-size: clamp(32px, 5.5vw, 75px);
    line-height: .98;
    letter-spacing: -2px;
    margin: 22px 0;
}

p {
    font-size: 13px;
    line-height: 1.7;
    opacity: .7;
    max-width: 400px;
}

.cta {
    display: inline-block;
    margin-top: 15px;
    border: 1px solid ${demo.accent};
    color: ${demo.accent};
    padding: 12px 18px;
    font-size: 11px;
    font-weight: bold;
    transition: background .3s;
}

.cta:hover {
    background: ${demo.accent}22;
}

.artwork {
    position: relative;
    min-height: 250px;
    display: grid;
    place-items: center;
}

.shape {
    width: 75%;
    aspect-ratio: 1;
    border-radius: 50% 50% 10% 50%;
    background:
        linear-gradient(
            135deg,
            ${demo.accent},
            ${demo.secondary} 85%
        );
    box-shadow: 20px 30px 60px #0003;
    transform: rotate(-15deg);
}

.ring {
    position: absolute;
    width: 85%;
    aspect-ratio: 1;
    border: 1px solid ${demo.accent}80;
    border-radius: 50%;
    transform: translate(15px, -15px);
}

.number {
    position: absolute;
    bottom: 0;
    right: 0;
    font-size: 70px;
    font-weight: 900;
    color: ${demo.accent};
    opacity: .35;
    line-height: 1;
}

.services {
    background: ${demo.secondary};
    padding: 35px 6%;
}

.services h2 {
    font-family: ${demo.font};
    font-size: 25px;
    margin: 0 0 20px;
}

.service-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.service {
    padding: 18px;
    border: 1px solid ${demo.foreground}20;
    font-size: 12px;
}

.service span {
    display: block;
    color: ${demo.accent};
    margin-bottom: 15px;
    font-size: 20px;
}

.about {
    padding: 40px 6%;
}

footer {
    padding: 20px 6%;
    border-top: 1px solid ${demo.foreground}20;
    font-size: 10px;
    opacity: .6;
}

@media(max-width: 600px) {

    nav {
        padding: 20px 6%;
    }

    .nav-links {
        gap: 10px;
        font-size: 9px;
    }

    .hero {
        grid-template-columns: 1fr;
        padding: 40px 7%;
        min-height: auto;
    }

    .artwork {
        min-height: 180px;
    }

    .shape {
        width: 50%;
    }

    .ring {
        width: 60%;
    }

    .service-grid {
        grid-template-columns: 1fr;
    }

}

@media(prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
}

</style>
</head>
<body>

<nav>
    <div class="brand">${demo.name}</div>
    <div class="nav-links">
        <a href="#about">ABOUT</a>
        <a href="#services">SERVICES</a>
    </div>
</nav>

<section class="hero">

    <div class="content">
        <div class="eyebrow">${demo.eyebrow}</div>
        <h1>${demo.headline}</h1>
        <p>${demo.description}</p>
        <a class="cta" href="#services">${demo.cta} ↗</a>
    </div>

    <div class="artwork" aria-hidden="true">
        <div class="shape"></div>
        <div class="ring"></div>
        <div class="number">${demo.number}</div>
    </div>

</section>

<section class="services" id="services">

    <h2>Designed around you.</h2>

    <div class="service-grid">

        ${demo.services.map((service, index) => `
            <div class="service">
                <span>0${index + 1}</span>
                ${service}
            </div>
        `).join("")}

    </div>

</section>

<section class="about" id="about">
    <h2>${demo.name}</h2>
    <p>${demo.description}</p>
</section>

<footer>
    Original website design concept by Robbie Calvin.
    Illustrative business, not a live client website.
</footer>

</body>
</html>`;

    }

    /* =========================================
       SHOWCASE INTERACTIONS
       ========================================= */

    const demoFrame = $("#demo-frame");
    const previewDevice = $("#preview-device");
    const previewDialog = $("#preview-dialog");

    let activeDemo = "beauty";

    function loadDemo(key) {

        if (!Object.hasOwn(demos, key)) return;

        activeDemo = key;

        const demo = demos[key];

        demoFrame.srcdoc = createDemoHTML(demo);

        $("#demo-name").textContent = demo.name;

        $("#demo-category").textContent = demo.category;

        $("#demo-address").textContent = demo.address;

        $$(".showcase-tab").forEach(button => {

            const active = button.dataset.demo === key;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

    }

    $$(".showcase-tab").forEach(button => {

        button.addEventListener("click", () => {

            loadDemo(button.dataset.demo);

        });

    });

    $$(".device-button").forEach(button => {

        button.addEventListener("click", () => {

            const device = button.dataset.device;

            if (!["desktop", "tablet", "mobile"].includes(device)) {
                return;
            }

            previewDevice.classList.remove(
                "desktop",
                "tablet",
                "mobile"
            );

            previewDevice.classList.add(device);

            $$(".device-button").forEach(item => {

                const active = item === button;

                item.classList.toggle("active", active);

                item.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

        });

    });

    $("#fullscreen-preview").addEventListener("click", () => {

        $("#dialog-title").textContent =
            `${demos[activeDemo].name} — Design Concept`;

        $("#fullscreen-frame").srcdoc =
            createDemoHTML(demos[activeDemo]);

        previewDialog.showModal();

    });

    $("#close-preview").addEventListener("click", () => {

        previewDialog.close();

    });

    previewDialog.addEventListener("click", event => {

        if (event.target === previewDialog) {
            previewDialog.close();
        }

    });

    previewDialog.addEventListener("close", () => {

        $("#fullscreen-frame").srcdoc = "";

        $("#fullscreen-preview").focus();

    });

    loadDemo(activeDemo);

    /* =========================================
       FAQ ACCORDION
       ========================================= */

    const faqItems = $$(".faq-list details");

    faqItems.forEach(item => {

        item.addEventListener("toggle", () => {

            if (!item.open) return;

            faqItems.forEach(other => {

                if (other !== item && other.open) {
                    other.open = false;
                }

            });

        });

    });

    /* =========================================
       MULTI-STEP PROJECT INTAKE
       ========================================= */

    const form = $("#project-form");

    const steps = $$(".wizard-step", form);

    const backButton = $("#wizard-back");
    const nextButton = $("#wizard-next");
    const submitButton = $("#wizard-submit");

    const formStatus = $("#form-status");

    let currentStep = 0;
    let submitting = false;

    function showStep(index, moveFocus = true) {

        if (index < 0 || index >= steps.length) return;

        currentStep = index;

        steps.forEach((step, i) => {

            const active = i === index;

            step.hidden = !active;

            step.classList.toggle("active", active);

        });

        const percentage = Math.round(
            (index + 1) / steps.length * 100
        );

        $("#wizard-step-label").textContent =
            `STEP ${index + 1} OF ${steps.length}`;

        $("#wizard-percent").textContent =
            `${percentage}%`;

        $("#wizard-progress-fill").style.width =
            `${percentage}%`;

        $(".wizard-progress").setAttribute(
            "aria-valuenow",
            String(percentage)
        );

        backButton.hidden = index === 0;

        nextButton.hidden = index === steps.length - 1;

        submitButton.hidden = index !== steps.length - 1;

        formStatus.textContent = "";

        if (moveFocus) {

            const legend = $("legend", steps[index]);

            legend.setAttribute("tabindex", "-1");

            legend.focus({ preventScroll: true });

        }

    }

    function validateStep(index) {

        const controls = $$(
            "input, select, textarea",
            steps[index]
        );

        for (const control of controls) {

            if (!control.checkValidity()) {

                showStep(index, false);

                control.reportValidity();

                control.focus();

                return false;

            }

        }

        return true;

    }

    nextButton.addEventListener("click", () => {

        if (validateStep(currentStep)) {

            showStep(currentStep + 1);

        }

    });

    backButton.addEventListener("click", () => {

        showStep(currentStep - 1);

    });

    // Native validation is handled step-by-step so that
    // invalid fields on hidden steps can be revealed.

    form.noValidate = true;

    form.addEventListener("keydown", event => {

        if (
            event.key === "Enter" &&
            event.target.tagName === "INPUT" &&
            !["checkbox", "radio"].includes(event.target.type) &&
            currentStep < steps.length - 1
        ) {

            event.preventDefault();

            nextButton.click();

        }

    });

    function collectProjectData() {

        const data = new FormData(form);

        return {

            businessName: data.get("businessName"),
            industry: data.get("industry"),
            website: data.get("website"),

            goals: data.getAll("goals"),
            services: data.get("services"),

            design: data.get("design"),
            designNotes: data.get("designNotes"),

            assets: data.getAll("assets"),
            assetNotes: data.get("assetNotes"),

            customerName: data.get("customerName"),
            email: data.get("email"),
            phone: data.get("phone"),

            consent: data.has("consent"),

            source: "100-dollar-landing-page",

            submittedAt: new Date().toISOString()

        };

    }

    form.addEventListener("submit", async event => {

        event.preventDefault();

        if (submitting) return;

        if (currentStep !== steps.length - 1) {

            if (validateStep(currentStep)) {
                showStep(currentStep + 1);
            }

            return;

        }

        for (let i = 0; i < steps.length; i++) {

            if (!validateStep(i)) return;

        }

        /*
         * Never display a successful submission unless
         * a configured backend actually accepts it.
         */

        if (!CONFIG.submissionEndpoint) {

            formStatus.textContent =
                "Your project details are ready. " +
                "The submission service is not connected yet. " +
                "No information has been sent.";

            return;

        }

        submitting = true;

        submitButton.disabled = true;
        backButton.disabled = true;

        submitButton.textContent = "Submitting...";

        formStatus.textContent = "";

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            15000
        );

        try {

            const response = await fetch(
                CONFIG.submissionEndpoint,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify(
                        collectProjectData()
                    ),

                    signal: controller.signal,

                    credentials: "same-origin"
                }
            );

            if (!response.ok) {

                throw new Error("Submission rejected");

            }

            const result = await response.json();

            if (result.success !== true) {

                throw new Error("Submission not confirmed");

            }

            form.hidden = true;

            $("#form-success").hidden = false;

            $("#wizard-step-label").textContent = "COMPLETE";

            $("#wizard-percent").textContent = "100%";

            $("#wizard-progress-fill").style.width = "100%";

            const successHeading = $("#form-success h3");

            successHeading.setAttribute("tabindex", "-1");

            successHeading.focus();

            form.reset();

        } catch (error) {

            formStatus.textContent =
                "Your enquiry could not be submitted. " +
                "Your details are still here. Please try again.";

        } finally {

            clearTimeout(timeout);

            submitting = false;

            submitButton.disabled = false;
            backButton.disabled = false;

            submitButton.textContent = "Submit Project ↗";

        }

    });

    showStep(0, false);

});


/* ===== JS: plugins/script.js ===== */

/* =========================================================
   ROBBIECALVIN.COM
   WORDPRESS PLUGINS
   INTERACTIVE EXPERIENCE
========================================================= */

(() => {

    "use strict";

    const CONFIG = {

        contactEmail: "robbiecalvin8@gmail.com",

        // Configure your server-side contact endpoint here.
        // Example: "/wp-json/robbie/v1/contact"
        contactEndpoint: "",

        maxDemoRows: 20,

        desktopParticles: 80,

        mobileParticles: 30,

        connectionDistance: 125,

        magneticStrength: 0.12

    };


    /* =====================================================
       PLUGIN CATALOGUE

       Add future plugins to this array.
    ===================================================== */

    const PLUGINS = [

        {

            id: "multirow",

            name: "Multirow Product Creator for WooCommerce",

            category: "WooCommerce Extension",

            categories: [
                "woocommerce",
                "wordpress",
                "automation"
            ],

            icon: "▦",

            tagline: "More products. Fewer clicks.",

            description:
                "Simplify WooCommerce product creation with " +
                "a centralized, multirow product creation workflow.",

            features: [

                "Multiple product creation",

                "Centralized product data entry",

                "Streamlined administrative workflows",

                "Reduced repetitive work"

            ],

            requirements:
                "WordPress and WooCommerce. Confirmed version " +
                "requirements will be published with the release.",

            installation:
                "Download the free plugin ZIP, then install it " +
                "from WordPress under Plugins > Add New > Upload Plugin.",

            changelog:
                "Release information will be published when " +
                "the plugin distribution is finalized.",

            version: null,

            downloadURL: "/assets/plugins/multirow-product-creator.zip",

            documentationURL: "",

            status: "featured"

        }

    ];


    const DEFAULT_PRODUCTS = [

        {

            name: "Classic T-Shirt",

            sku: "TS-001",

            price: "24.99",

            category: "Clothing"

        },

        {

            name: "Premium Hoodie",

            sku: "HD-001",

            price: "59.99",

            category: "Clothing"

        },

        {

            name: "Canvas Tote",

            sku: "CT-001",

            price: "19.99",

            category: "Accessories"

        }

    ];


    const CATEGORIES = [

        "General",

        "Clothing",

        "Accessories",

        "Electronics",

        "Home & Living",

        "Beauty",

        "Digital Products",

        "Other"

    ];


    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const $$ = (selector, root = document) =>
        [...root.querySelectorAll(selector)];


    const escapeHTML = (value) =>
        String(value ?? "").replace(/[&<>"']/g, character => ({

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#39;"

        })[character]);


    const currency = new Intl.NumberFormat("en-CA", {

        style: "currency",

        currency: "CAD"

    });


    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );


    function initialize() {

        const page = $(".rcp-page");

        if (!page || page.dataset.initialized === "true") {
            return;
        }

        page.dataset.initialized = "true";

        initializeReveals(page);

        initializeParticles(page);

        initializeLighting(page);

        initializeMagneticButtons(page);

        initializeDemo(page);

        initializeCatalogue(page);

        initializePluginDialog(page);

        initializeRequestForm(page);

        initializeFAQ(page);

        initializeAnchorLinks(page);

    }


    /* =====================================================
       SCROLL REVEALS
    ===================================================== */

    function initializeReveals(page) {

        if (
            motionPreference.matches ||
            !("IntersectionObserver" in window)
        ) {
            return;
        }

        const elements = $$(".rcp-reveal", page);

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("rcp-visible");

                observer.unobserve(entry.target);

            });

        }, {

            threshold: 0.08

        });

        elements.forEach(element => {

            const siblings = [...element.parentElement.children]
                .filter(item =>
                    item.classList.contains("rcp-reveal")
                );

            const index = siblings.indexOf(element);

            element.style.setProperty(

                "--rcp-delay",

                `${Math.min(index * 85, 255)}ms`

            );

            observer.observe(element);

        });

        page.classList.add("rcp-js");

        motionPreference.addEventListener("change", event => {

            if (event.matches) {

                elements.forEach(element =>
                    element.classList.add("rcp-visible")
                );

                observer.disconnect();

            }

        });

    }


    /* =====================================================
       EMERALD PARTICLE NETWORK
    ===================================================== */

    function initializeParticles(page) {

        const canvas = $("#rcp-particles", page);

        const hero = $(".rcp-hero", page);

        if (!canvas || !hero) {
            return;
        }

        const context = canvas.getContext("2d");

        if (!context) {
            return;
        }

        let width = 0;

        let height = 0;

        let particles = [];

        let frame = null;

        let lastFrame = 0;

        let visible = true;

        const pointer = {

            x: -10000,

            y: -10000

        };


        function resize() {

            const bounds = hero.getBoundingClientRect();

            width = Math.max(1, bounds.width);

            height = Math.max(1, bounds.height);

            const pixelBudget = 4000000;

            const ratio = Math.min(

                window.devicePixelRatio || 1,

                2,

                Math.sqrt(pixelBudget / (width * height))

            );

            canvas.width = Math.round(width * ratio);

            canvas.height = Math.round(height * ratio);

            context.setTransform(ratio, 0, 0, ratio, 0, 0);

            const count = width < 700

                ? CONFIG.mobileParticles

                : CONFIG.desktopParticles;

            particles = Array.from({ length: count }, () => ({

                x: Math.random() * width,

                y: Math.random() * height,

                vx: (Math.random() - 0.5) * 0.35,

                vy: (Math.random() - 0.5) * 0.35,

                radius: 0.7 + Math.random() * 1.6,

                opacity: 0.15 + Math.random() * 0.45

            }));

            draw(false);

        }


        function draw(update = true) {

            context.clearRect(0, 0, width, height);

            for (const particle of particles) {

                if (update) {

                    particle.x += particle.vx;

                    particle.y += particle.vy;

                    const dx = particle.x - pointer.x;

                    const dy = particle.y - pointer.y;

                    const distance = Math.hypot(dx, dy);

                    if (distance > 0 && distance < 110) {

                        const force = (110 - distance) / 110;

                        particle.x += (dx / distance) * force * 1.6;

                        particle.y += (dy / distance) * force * 1.6;

                    }

                    if (particle.x < 0) particle.x = width;

                    if (particle.x > width) particle.x = 0;

                    if (particle.y < 0) particle.y = height;

                    if (particle.y > height) particle.y = 0;

                }

                context.beginPath();

                context.arc(

                    particle.x,

                    particle.y,

                    particle.radius,

                    0,

                    Math.PI * 2

                );

                context.fillStyle =
                    `rgba(110,231,183,${particle.opacity})`;

                context.fill();

            }


            for (let i = 0; i < particles.length; i++) {

                for (let j = i + 1; j < particles.length; j++) {

                    const first = particles[i];

                    const second = particles[j];

                    const distance = Math.hypot(

                        first.x - second.x,

                        first.y - second.y

                    );

                    if (distance > CONFIG.connectionDistance) {
                        continue;
                    }

                    const opacity =

                        (1 - distance / CONFIG.connectionDistance)
                        * 0.12;

                    context.beginPath();

                    context.moveTo(first.x, first.y);

                    context.lineTo(second.x, second.y);

                    context.strokeStyle =
                        `rgba(52,211,153,${opacity})`;

                    context.lineWidth = 0.6;

                    context.stroke();

                }

            }

        }


        function animate(timestamp) {

            frame = null;

            if (
                !visible ||
                document.hidden ||
                motionPreference.matches
            ) {
                return;
            }

            // Limit decorative rendering to approximately 30 FPS.

            if (timestamp - lastFrame >= 33) {

                draw();

                lastFrame = timestamp;

            }

            frame = requestAnimationFrame(animate);

        }


        function synchronize() {

            const shouldAnimate =

                visible &&
                !document.hidden &&
                !motionPreference.matches;

            if (shouldAnimate && frame === null) {

                frame = requestAnimationFrame(animate);

            } else if (!shouldAnimate && frame !== null) {

                cancelAnimationFrame(frame);

                frame = null;

            }

            if (motionPreference.matches) {
                draw(false);
            }

        }


        hero.addEventListener("pointermove", event => {

            if (
                !finePointer.matches ||
                motionPreference.matches
            ) {
                return;
            }

            const bounds = hero.getBoundingClientRect();

            pointer.x = event.clientX - bounds.left;

            pointer.y = event.clientY - bounds.top;

        }, { passive: true });


        hero.addEventListener("pointerleave", () => {

            pointer.x = -10000;

            pointer.y = -10000;

        });


        if ("ResizeObserver" in window) {

            const resizeObserver = new ResizeObserver(resize);

            resizeObserver.observe(hero);

        } else {

            window.addEventListener("resize", resize);

        }


        if ("IntersectionObserver" in window) {

            const visibilityObserver = new IntersectionObserver(
                entries => {

                    visible = entries[0].isIntersecting;

                    synchronize();

                }
            );

            visibilityObserver.observe(hero);

        }


        document.addEventListener(
            "visibilitychange",
            synchronize
        );

        motionPreference.addEventListener(
            "change",
            synchronize
        );

        resize();

        synchronize();

    }


    /* =====================================================
       CURSOR-REACTIVE CARD LIGHTING
    ===================================================== */

    function initializeLighting(page) {

        page.addEventListener("pointermove", event => {

            if (
                !finePointer.matches ||
                motionPreference.matches
            ) {
                return;
            }

            const card = event.target.closest(

                ".rcp-card, " +

                ".rcp-price-card, " +

                ".rcp-workflow-card, " +

                ".rcp-catalogue-card"

            );

            if (!card) {
                return;
            }

            const bounds = card.getBoundingClientRect();

            card.style.setProperty(

                "--rcp-mx",

                `${event.clientX - bounds.left}px`

            );

            card.style.setProperty(

                "--rcp-my",

                `${event.clientY - bounds.top}px`

            );

        }, { passive: true });

    }


    /* =====================================================
       MAGNETIC BUTTONS
    ===================================================== */

    function initializeMagneticButtons(page) {

        $$(".rcp-magnetic", page).forEach(button => {

            button.addEventListener("pointermove", event => {

                if (
                    !finePointer.matches ||
                    motionPreference.matches ||
                    button.disabled
                ) {
                    return;
                }

                const bounds = button.getBoundingClientRect();

                const x = event.clientX -
                    bounds.left - bounds.width / 2;

                const y = event.clientY -
                    bounds.top - bounds.height / 2;

                button.style.transform =

                    `translate(${x * CONFIG.magneticStrength}px,` +

                    `${y * CONFIG.magneticStrength}px)`;

            });

            button.addEventListener("pointerleave", () => {

                button.style.transform = "";

            });

            button.addEventListener("blur", () => {

                button.style.transform = "";

            });

        });

        motionPreference.addEventListener("change", event => {

            if (event.matches) {

                $$(".rcp-magnetic", page).forEach(button => {

                    button.style.transform = "";

                });

            }

        });

    }


    /* =====================================================
       INTERACTIVE MULTIROW PRODUCT SIMULATOR
    ===================================================== */

    function initializeDemo(page) {

        const form = $("#rcp-demo-form", page);

        const rows = $("#rcp-product-rows", page);

        const addButton = $("#rcp-add-row", page);

        const resetButton = $("#rcp-reset-demo", page);

        const createButton = $("#rcp-create-products", page);

        const result = $("#rcp-demo-result", page);

        const countElement = $("#rcp-product-count", page);

        const validElement = $("#rcp-valid-count", page);

        const totalElement = $("#rcp-total-price", page);

        if (!form || !rows || !addButton || !resetButton ||
            !createButton || !result || !countElement ||
            !validElement || !totalElement) {
            return;
        }

        let nextID = 0;

        let products = [];

        let simulationRunning = false;

        let simulationTimer = null;


        function newProduct(values = {}) {

            return {

                id: ++nextID,

                name: "",

                sku: "",

                price: "",

                category: "General",

                ...values

            };

        }


        function clearResult() {

            result.hidden = true;

            result.textContent = "";

            result.classList.remove("rcp-error");

        }


        function isValid(product) {

            return (

                product.name.trim().length > 0 &&

                product.price.trim().length > 0 &&

                Number.isFinite(Number(product.price)) &&

                Number(product.price) >= 0 &&

                Number(product.price) <= 1000000

            );

        }


        function renderRow(product, index, animate = false) {

            const row = document.createElement("tr");

            row.dataset.id = String(product.id);

            if (animate) {

                row.classList.add("rcp-new-row");

            }

            const categoryOptions = CATEGORIES.map(category =>

                `<option value="${escapeHTML(category)}"
                    ${category === product.category ? "selected" : ""}>
                    ${escapeHTML(category)}
                </option>`

            ).join("");

            row.innerHTML = `

                <td class="rcp-row-number">
                    ${String(index + 1).padStart(2, "0")}
                </td>

                <td>
                    <input
                        type="text"
                        data-field="name"
                        aria-label="Product ${index + 1} name"
                        placeholder="Product name"
                        maxlength="150"
                        value="${escapeHTML(product.name)}"
                        required
                    >
                </td>

                <td>
                    <input
                        type="text"
                        data-field="sku"
                        aria-label="Product ${index + 1} SKU"
                        placeholder="SKU"
                        maxlength="80"
                        value="${escapeHTML(product.sku)}"
                    >
                </td>

                <td>
                    <input
                        type="number"
                        data-field="price"
                        aria-label="Product ${index + 1} price"
                        placeholder="0.00"
                        min="0"
                        max="1000000"
                        step="0.01"
                        value="${escapeHTML(product.price)}"
                        required
                    >
                </td>

                <td>
                    <select
                        data-field="category"
                        aria-label="Product ${index + 1} category">
                        ${categoryOptions}
                    </select>
                </td>

                <td>
                    <button
                        type="button"
                        class="rcp-remove-row"
                        aria-label="Remove product ${index + 1}">
                        ×
                    </button>
                </td>

            `;

            return row;

        }


        function updateStats() {

            const validProducts = products.filter(isValid);

            const totalCents = validProducts.reduce(

                (sum, product) =>
                    sum + Math.round(Number(product.price) * 100),

                0

            );

            countElement.textContent = products.length;

            validElement.textContent = validProducts.length;

            totalElement.textContent =
                currency.format(totalCents / 100);

            if (!simulationRunning) {

                createButton.textContent =

                    `Create ${products.length} ` +

                    `${products.length === 1 ? "Product" : "Products"}`;

            }

            addButton.disabled =

                simulationRunning ||

                products.length >= CONFIG.maxDemoRows;

            createButton.disabled =

                simulationRunning ||

                validProducts.length !== products.length ||

                products.length === 0;

            $$(".rcp-remove-row", rows).forEach(button => {

                button.disabled =

                    simulationRunning ||

                    products.length <= 1;

            });

        }


        function render() {

            rows.replaceChildren();

            products.forEach((product, index) => {

                rows.appendChild(renderRow(product, index));

            });

            updateStats();

        }


        function cancelSimulation() {

            if (simulationTimer !== null) {

                clearTimeout(simulationTimer);

                simulationTimer = null;

            }

            simulationRunning = false;

            $$("input, select", rows).forEach(field => {

                field.disabled = false;

            });

            updateStats();

        }


        function reset() {

            cancelSimulation();

            products = DEFAULT_PRODUCTS.map(product =>
                newProduct(product)
            );

            clearResult();

            render();

        }


        function updateProduct(event) {

            const field = event.target.closest("[data-field]");

            if (!field || simulationRunning) {
                return;
            }

            const row = field.closest("tr");

            const product = products.find(item =>

                String(item.id) === row.dataset.id

            );

            if (!product) {
                return;
            }

            const key = field.dataset.field;

            if (!["name", "sku", "price", "category"].includes(key)) {
                return;
            }

            product[key] = field.value;

            clearResult();

            updateStats();

        }


        rows.addEventListener("input", updateProduct);

        rows.addEventListener("change", updateProduct);


        addButton.addEventListener("click", () => {

            if (
                simulationRunning ||
                products.length >= CONFIG.maxDemoRows
            ) {
                return;
            }

            const product = newProduct();

            products.push(product);

            const row = renderRow(

                product,

                products.length - 1,

                true

            );

            rows.appendChild(row);

            clearResult();

            updateStats();

            $('[data-field="name"]', row)?.focus();

        });


        rows.addEventListener("click", event => {

            const button = event.target.closest(".rcp-remove-row");

            if (
                !button ||
                simulationRunning ||
                products.length <= 1
            ) {
                return;
            }

            const row = button.closest("tr");

            const index = products.findIndex(product =>

                String(product.id) === row.dataset.id

            );

            if (index < 0) {
                return;
            }

            products.splice(index, 1);

            clearResult();

            render();

            const nextRow = rows.children[
                Math.min(index, products.length - 1)
            ];

            $('[data-field="name"]', nextRow)?.focus();

        });


        resetButton.addEventListener("click", reset);


        form.addEventListener("submit", event => {

            event.preventDefault();

            if (simulationRunning) {
                return;
            }

            if (!form.reportValidity()) {
                return;
            }

            if (!products.every(isValid)) {
                return;
            }

            const skus = products

                .map(product => product.sku.trim().toLowerCase())

                .filter(Boolean);

            if (new Set(skus).size !== skus.length) {

                result.hidden = false;

                result.classList.add("rcp-error");

                result.textContent =

                    "Duplicate SKUs detected. Give each product " +

                    "a unique SKU before continuing.";

                return;

            }

            clearResult();

            simulationRunning = true;

            createButton.textContent = "Simulating product creation...";

            $$("input, select", rows).forEach(field => {

                field.disabled = true;

            });

            updateStats();

            const count = products.length;

            const duration = motionPreference.matches

                ? 0

                : Math.min(700 + count * 70, 1800);

            simulationTimer = setTimeout(() => {

                simulationTimer = null;

                simulationRunning = false;

                $$("input, select", rows).forEach(field => {

                    field.disabled = false;

                });

                result.hidden = false;

                result.textContent =

                    `✓ ${count} ${count === 1 ? "product" : "products"} ` +

                    "successfully created in the simulation. " +

                    "No actual WooCommerce products were created.";

                updateStats();

            }, duration);

        });


        reset();

    }


    /* =====================================================
       DATA-DRIVEN PLUGIN CATALOGUE
    ===================================================== */

    function initializeCatalogue(page) {

        const grid = $("#rcp-catalogue-grid", page);

        const counter = $("#rcp-catalogue-count", page);

        const filters = $$(".rcp-filter", page);

        if (!grid || !counter) {
            return;
        }


        function render(category = "all") {

            const filtered = PLUGINS.filter(plugin =>

                category === "all" ||

                plugin.categories.includes(category)

            );

            counter.textContent =

                `${filtered.length} ` +

                `${filtered.length === 1 ? "plugin" : "plugins"}`;

            grid.replaceChildren();

            if (!filtered.length) {

                const empty = document.createElement("div");

                empty.className = "rcp-empty-state";

                empty.textContent =

                    "No plugins in this category yet. " +

                    "More tools are planned for the collection.";

                grid.appendChild(empty);

                return;

            }

            filtered.forEach(plugin => {

                const card = document.createElement("article");

                card.className = "rcp-catalogue-card";

                card.innerHTML = `

                    <div class="rcp-catalogue-icon">
                        ${escapeHTML(plugin.icon)}
                    </div>

                    <div class="rcp-product-category">
                        ${escapeHTML(plugin.category)}
                    </div>

                    <h3>${escapeHTML(plugin.name)}</h3>

                    <p>${escapeHTML(plugin.description)}</p>

                    <button
                        type="button"
                        class="rcp-button rcp-secondary rcp-full-width"
                        data-plugin-details="${escapeHTML(plugin.id)}">

                        Explore Plugin ↗

                    </button>

                `;

                grid.appendChild(card);

                if (
                    !motionPreference.matches &&
                    typeof card.animate === "function"
                ) {

                    card.animate([

                        {
                            opacity: 0,
                            transform: "translateY(12px)"
                        },

                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }

                    ], {

                        duration: 400,

                        easing: "cubic-bezier(.2,.8,.2,1)"

                    });

                }

            });

        }


        filters.forEach(button => {

            button.addEventListener("click", () => {

                filters.forEach(filter => {

                    const active = filter === button;

                    filter.classList.toggle(
                        "rcp-filter-active",
                        active
                    );

                    filter.setAttribute(
                        "aria-pressed",
                        String(active)
                    );

                });

                render(button.dataset.filter);

            });

        });


        render();

    }


    /* =====================================================
       PLUGIN INFORMATION MODAL
    ===================================================== */

    function initializePluginDialog(page) {

        const dialog = $("#rcp-plugin-dialog", page);

        const title = $("#rcp-dialog-title", page);

        const content = $("#rcp-dialog-content", page);

        const close = $("#rcp-dialog-close", page);

        const demo = $("#rcp-dialog-demo", page);

        const enquiry = $("#rcp-dialog-enquiry", page);

        if (!dialog || !title || !content ||
            !close || !demo || !enquiry) {
            return;
        }

        let previousFocus = null;

        let previousOverflow = "";

        let pendingTarget = null;


        function openPlugin(id, trigger) {

            const plugin = PLUGINS.find(item => item.id === id);

            if (!plugin || dialog.open) {
                return;
            }

            if (typeof dialog.showModal !== "function") {

                $("#featured-plugin", page)?.scrollIntoView();

                return;

            }

            previousFocus = trigger;

            previousOverflow = document.body.style.overflow;

            title.textContent = plugin.name;

            content.innerHTML = `

                ${plugin.downloadURL ? `
                    <p>
                        <a class="rcp-button rcp-primary rcp-full-width"
                           href="${escapeHTML(plugin.downloadURL)}"
                           download>
                            Download Free Plugin ↗
                        </a>
                    </p>
                ` : ""}

                <p>${escapeHTML(plugin.description)}</p>

                <h3>Core functionality</h3>

                <ul class="rcp-checklist">

                    ${plugin.features.map(feature =>
                        `<li>${escapeHTML(feature)}</li>`
                    ).join("")}

                </ul>

                <h3>Requirements</h3>

                <p>${escapeHTML(plugin.requirements)}</p>

                <h3>Installation</h3>

                <p>${escapeHTML(plugin.installation)}</p>

                <h3>Release information</h3>

                <p>${escapeHTML(plugin.changelog)}</p>

            `;

            demo.hidden = plugin.id !== "multirow";

            dialog.showModal();

            document.body.style.overflow = "hidden";

            close.focus();

        }


        page.addEventListener("click", event => {

            const trigger = event.target.closest(
                "[data-plugin-details]"
            );

            if (!trigger) {
                return;
            }

            openPlugin(trigger.dataset.pluginDetails, trigger);

        });


        close.addEventListener("click", () => {

            dialog.close();

        });


        dialog.addEventListener("click", event => {

            if (event.target === dialog) {

                dialog.close();

            }

        });


        dialog.addEventListener("close", () => {

            document.body.style.overflow = previousOverflow;

            if (pendingTarget) {

                const target = pendingTarget;

                pendingTarget = null;

                requestAnimationFrame(() => {

                    scrollToSection(target);

                    if (target === "#plugin-request") {

                        $("#rcp-request-subject", page)
                            ?.focus({ preventScroll: true });

                    }

                });

            } else {

                previousFocus?.focus({ preventScroll: true });

            }

        });


        demo.addEventListener("click", () => {

            pendingTarget = "#plugin-demo";

            dialog.close();

        });


        enquiry.addEventListener("click", () => {

            const subject = $("#rcp-request-subject", page);

            if (subject) {

                subject.value = "General enquiry";

            }

            pendingTarget = "#plugin-request";

            dialog.close();

        });

    }


    /* =====================================================
       LICENCE INTEREST
    ===================================================== */

    function initializePricing(page) {

        $$("[data-plan]", page).forEach(button => {

            button.addEventListener("click", () => {

                const plan = LICENCES[button.dataset.plan];

                if (!plan) {
                    return;
                }

                const form = $("#rcp-request-form", page);

                const subject = $("#rcp-request-subject", page);

                const message = $('textarea[name="message"]', form);

                if (!form || !subject || !message) {
                    return;
                }

                subject.value = plan.name;

                if (!message.value.trim()) {

                    message.value =

                        "I'm interested in the " + plan.name +

                        " for Multirow Product Creator for WooCommerce. " +

                        "Please send me information about availability " +

                        "and final licensing terms.";

                }

                scrollToSection("#plugin-request");

                subject.focus({ preventScroll: true });

            });

        });

    }


    /* =====================================================
       PLUGIN REQUEST FORM

       Never expose Brevo or other email API keys here.
       Email delivery must be handled server-side.
    ===================================================== */

    function initializeRequestForm(page) {

        const form = $("#rcp-request-form", page);

        const submit = $("#rcp-request-submit", page);

        const status = $("#rcp-request-status", page);

        if (!form || !submit || !status) {
            return;
        }

        let sending = false;


        function setStatus(message, type = "") {

            status.textContent = message;

            status.className = type

                ? `rcp-${type}`

                : "";

        }


        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (sending || !form.reportValidity()) {
                return;
            }

            const fields = Object.fromEntries(
                new FormData(form).entries()
            );

            if (fields.company_fax) {

                setStatus("Unable to submit this enquiry.", "error");

                return;

            }

            delete fields.company_fax;

            fields.source = "plugins-page";


            /* =============================================
               FALLBACK: OPEN THE VISITOR'S EMAIL CLIENT

               This does not claim the email was sent.
            ============================================= */

            if (!CONFIG.contactEndpoint) {

                const subject =

                    `[Plugin Enquiry] ${fields.subject}`;

                const body = [

                    "WordPress Plugin Enquiry",

                    "",

                    `Name: ${fields.name}`,

                    `Email: ${fields.email}`,

                    `Subject: ${fields.subject}`,

                    `Platform: ${fields.platform}`,

                    `Website: ${fields.website || "Not provided"}`,

                    "",

                    fields.message,

                    "",

                    "Submitted from robbiecalvin.com/plugins/"

                ].join("\n");

                const mailto =

                    `mailto:${CONFIG.contactEmail}` +

                    `?subject=${encodeURIComponent(subject)}` +

                    `&body=${encodeURIComponent(body)}`;

                setStatus(

                    "Your email draft is ready. Your email " +

                    "application should open. Please send the " +

                    "message from there to complete your enquiry."

                );

                window.location.href = mailto;

                return;

            }


            /* =============================================
               SERVER-SIDE SUBMISSION
            ============================================= */

            let endpoint;

            try {

                endpoint = new URL(
                    CONFIG.contactEndpoint,
                    window.location.origin
                );

                if (endpoint.origin !== window.location.origin) {

                    throw new Error("Invalid contact endpoint.");

                }

            } catch {

                setStatus(

                    "The contact service is not configured correctly. " +

                    `Please email ${CONFIG.contactEmail}.`,

                    "error"

                );

                return;

            }

            sending = true;

            submit.disabled = true;

            submit.textContent = "Sending enquiry...";

            setStatus("Submitting your message securely...");

            const controller = new AbortController();

            const timeout = setTimeout(() => {

                controller.abort();

            }, 15000);


            try {

                const response = await fetch(endpoint.href, {

                    method: "POST",

                    credentials: "same-origin",

                    headers: {

                        "Content-Type": "application/json",

                        "Accept": "application/json"

                    },

                    body: JSON.stringify(fields),

                    signal: controller.signal

                });

                const data = await response.json();

                if (!response.ok || data.success !== true) {

                    throw new Error("Submission not confirmed.");

                }

                setStatus(

                    "✓ Your enquiry has been submitted successfully. " +

                    "Thank you for getting in touch.",

                    "success"

                );

                form.reset();

            } catch {

                setStatus(

                    "Your submission could not be confirmed. " +

                    "Your information has been preserved. " +

                    `You can also contact ${CONFIG.contactEmail}.`,

                    "error"

                );

            } finally {

                clearTimeout(timeout);

                sending = false;

                submit.disabled = false;

                submit.textContent = "Send Enquiry ↗";

            }

        });

    }


    /* =====================================================
       FAQ ACCORDION
    ===================================================== */

    function initializeFAQ(page) {

        const items = $$(".rcp-faq details", page);

        items.forEach(item => {

            item.addEventListener("toggle", () => {

                if (!item.open) {
                    return;
                }

                items.forEach(other => {

                    if (other !== item && other.open) {

                        other.open = false;

                    }

                });

            });

        });

    }


    /* =====================================================
       SMOOTH SECTION NAVIGATION
    ===================================================== */

    function scrollToSection(selector) {

        const target = document.getElementById(

            selector.replace(/^#/, "")

        );

        if (!target) {
            return;
        }

        target.scrollIntoView({

            behavior: motionPreference.matches

                ? "instant"

                : "smooth",

            block: "start"

        });

    }


    function initializeAnchorLinks(page) {

        page.addEventListener("click", event => {

            const anchor = event.target.closest('a[href^="#"]');

            if (
                !anchor ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
            ) {
                return;
            }

            const destination = anchor.getAttribute("href");

            if (!destination || destination === "#") {
                return;
            }

            const target = document.getElementById(
                destination.slice(1)
            );

            if (!target) {
                return;
            }

            event.preventDefault();

            scrollToSection(destination);

            history.replaceState(null, "", destination);

        });

    }


    /* =====================================================
       INITIALIZATION
    ===================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize,

            { once: true }

        );

    } else {

        initialize();

    }

})();


/* ===== JS: vibecoding/script.js ===== */

(() => {

    "use strict";

    /* =========================================
       ROBBIECALVIN.COM
       VIBE CODING EXPERIENCE ENGINE
       ========================================= */

    const CONFIG = {

        contactEndpoint: "/wp-json/robbie/v1/contact",

        currency: "CAD",

        locale: "en-CA",

        particleCount: 75,

        particleDistance: 125,

        heroCycle: 8500

    };

    /* =========================================
       LEARNING AREAS
       ========================================= */

    const LEARNING = [

        {
            icon: "✦",
            title: "Prompt Engineering",
            description:
                "Communicate precise requirements and get more useful results from artificial intelligence."
        },
        {
            icon: "◇",
            title: "Idea Development",
            description:
                "Transform rough ideas into structured, achievable software projects."
        },
        {
            icon: "◫",
            title: "Website Development",
            description:
                "Build landing pages, business websites and interactive digital experiences."
        },
        {
            icon: "▦",
            title: "Application Development",
            description:
                "Explore functional desktop, browser and mobile-oriented applications."
        },
        {
            icon: "◈",
            title: "UI & UX Design",
            description:
                "Design distinctive, polished interfaces instead of generic AI-generated dashboards."
        },
        {
            icon: "⌘",
            title: "AI Automation",
            description:
                "Create automated workflows that reduce repetitive tasks and improve productivity."
        },
        {
            icon: "{ }",
            title: "Backend & Databases",
            description:
                "Understand APIs, databases, authentication and application architecture."
        },
        {
            icon: "⑂",
            title: "Git & GitHub",
            description:
                "Manage repositories, development history, backups and version control."
        },
        {
            icon: "⌕",
            title: "Debugging with AI",
            description:
                "Investigate errors, identify root causes and verify proposed fixes."
        },
        {
            icon: "◎",
            title: "Multi-Agent Development",
            description:
                "Coordinate different AI tools throughout a software development project."
        },
        {
            icon: "↗",
            title: "Deployment & Hosting",
            description:
                "Learn how to move your creations from your computer to the internet."
        },
        {
            icon: "✓",
            title: "Security & Quality",
            description:
                "Understand testing, security reviews, responsible development and release readiness."
        }

    ];

    /* =========================================
       AI DEVELOPMENT TOOLKIT
       ========================================= */

    const TOOLS = [

        {
            icon: "GPT",
            title: "ChatGPT",
            description: "Ideation, planning and development."
        },
        {
            icon: "</>",
            title: "Codex",
            description: "Software engineering and implementation."
        },
        {
            icon: "C",
            title: "Claude",
            description: "Analysis, coding and architecture."
        },
        {
            icon: "✦",
            title: "Gemini",
            description: "Research and multimodal assistance."
        },
        {
            icon: "G",
            title: "Grok",
            description: "Alternative perspectives and research."
        },
        {
            icon: "⑂",
            title: "GitHub",
            description: "Version control and collaboration."
        },
        {
            icon: "☁",
            title: "Cloudflare",
            description: "Hosting, networking and deployment."
        },
        {
            icon: "ϟ",
            title: "Supabase",
            description: "Databases and authentication."
        },
        {
            icon: "W",
            title: "WordPress",
            description: "Website development and publishing."
        }

    ];

    /* =========================================
       PROJECT PORTFOLIO

       Add verified screenshots to the image
       property when they become available.

       Example:
       image: "../assets/images/projects/codexmaster.png"

       Empty image values display branded
       concept artwork, not fake screenshots.
       ========================================= */

    let PROJECTS = [

        {
            name: "CodexMaster",
            category: "developer",
            label: "AI DEVELOPER TOOLKIT",
            icon: "✦",
            color: "#a855f7",
            image: "",
            url: "../codex-master/",
            description:
                "Specialized AI development skills and workflows designed to improve software engineering."
        },

        {
            name: "Badehaus X",
            category: "business",
            label: "APPLICATION DEVELOPMENT",
            icon: "▥",
            color: "#fb7185",
            image: "",
            url: "../badehaus-x/",
            description:
                "A complex application project involving authentication, real-time communication, backend infrastructure and security testing."
        },

        {
            name: "SpeechFlow",
            category: "ai",
            label: "VOICE TECHNOLOGY",
            icon: "≋",
            color: "#60a5fa",
            image: "",
            url: "../speechflow/",
            description:
                "A speech-focused application exploring AI-powered audio and voice workflows."
        },

        {
            name: "QuickWoo Desktop",
            category: "business",
            label: "E-COMMERCE SOFTWARE",
            icon: "◇",
            color: "#c084fc",
            image: "",
            url: "../quickwoo-desktop/",
            description:
                "A desktop application designed around WooCommerce store management and operational efficiency."
        },

        {
            name: "Myra",
            category: "developer",
            label: "INDEPENDENT SOFTWARE",
            icon: "▤",
            color: "#94a3b8",
            image: "",
            url: "../myra/",
            description:
                "An independent software project developed through AI-assisted engineering."
        },

        {
            name: "KIMIX",
            category: "creative",
            label: "CREATIVE TECHNOLOGY",
            icon: "♫",
            color: "#f472b6",
            image: "",
            url: "../kimix/",
            description:
                "A digital audio and creative technology project exploring new creative workflows."
        },

        {
            name: "SEO Master",
            category: "business",
            label: "SEARCH INTELLIGENCE",
            icon: "⌕",
            color: "#34d399",
            image: "",
            url: "",
            description:
                "A platform designed for competitor research, keyword discovery, technical SEO audits and search optimization."
        },

        {
            name: "GrowthMaster",
            category: "ai",
            label: "MARKETING AUTOMATION",
            icon: "↗",
            color: "#a3e635",
            image: "",
            url: "",
            description:
                "An AI-powered growth intelligence platform for audience discovery, marketing strategies and business development."
        },

        {
            name: "AvatarMaster",
            category: "ai",
            label: "GENERATIVE AI",
            icon: "◎",
            color: "#38bdf8",
            image: "",
            url: "",
            description:
                "An AI talking-avatar studio exploring facial animation, speech generation and Apple Silicon acceleration."
        },

        {
            name: "MasterSuite",
            category: "business",
            label: "BUSINESS OPERATING SYSTEM",
            icon: "▦",
            color: "#818cf8",
            image: "",
            url: "",
            description:
                "A modular business operating system bringing management, intelligence and automation tools together."
        },

        {
            name: "FobFather",
            category: "web",
            label: "BUSINESS WEBSITE",
            icon: "⚿",
            color: "#eab308",
            image: "",
            url: "../fobfather/",
            description:
                "A digital presence for a key fob duplication business."
        },

        {
            name: "Crystal Eye",
            category: "web",
            label: "TECHNOLOGY WEBSITE",
            icon: "◉",
            color: "#c084fc",
            image: "",
            url: "../crystal-eye/",
            description:
                "A technology-focused website with a distinctive digital identity."
        },

        {
            name: "Black Mage: Arcane Ascension",
            category: "games",
            label: "FANTASY ACTION RPG",
            icon: "✧",
            color: "#a78bfa",
            image: "",
            url: "",
            description:
                "An ambitious fantasy action RPG project combining cinematic storytelling, exploration and combat."
        },

        {
            name: "AFTERSHOCK",
            category: "games",
            label: "SURVIVAL GAME DEVELOPMENT",
            icon: "ϟ",
            color: "#f97316",
            image: "",
            url: "",
            description:
                "A disaster survival game project exploring a fictional earthquake scenario in Vancouver."
        },

        {
            name: "Nexus",
            category: "ai",
            label: "AI COORDINATION",
            icon: "⌘",
            color: "#22d3ee",
            image: "",
            url: "",
            description:
                "A project coordination concept designed to distribute development tasks across multiple AI agents."
        },

        {
            name: "LeadMaster",
            category: "business",
            label: "BUSINESS INTELLIGENCE",
            icon: "◎",
            color: "#2dd4bf",
            image: "",
            url: "",
            description:
                "A business discovery and opportunity assessment tool for identifying potential website, SEO and WordPress clients."
        },

        {
            name: "Typing School",
            category: "creative",
            label: "EDUCATIONAL SOFTWARE",
            icon: "⌨",
            color: "#facc15",
            image: "",
            url: "../typing-school/",
            description:
                "An educational software project focused on developing typing skills through interactive experiences."
        },

        {
            name: "Launchboard",
            category: "developer",
            label: "PRODUCTIVITY SOFTWARE",
            icon: "↗",
            color: "#fb923c",
            image: "",
            url: "../launchboard/",
            description:
                "An independent productivity software project exploring streamlined digital workflows."
        }

    ];

    // Only show projects with a real public site or repository link.
    PROJECTS = PROJECTS.filter(project => project.url);

    /* =========================================
       TARGET AUDIENCE
       ========================================= */

    const AUDIENCES = [

        {
            icon: "↗",
            title: "Entrepreneurs",
            description:
                "Build and validate business ideas before committing to larger development investments."
        },
        {
            icon: "✦",
            title: "Creative Professionals",
            description:
                "Turn creative concepts into interactive digital experiences."
        },
        {
            icon: "◇",
            title: "Small Business Owners",
            description:
                "Create useful tools, websites and workflows for your business."
        },
        {
            icon: "▤",
            title: "Students",
            description:
                "Explore modern software development through practical learning."
        },
        {
            icon: "</>",
            title: "Existing Developers",
            description:
                "Expand and accelerate your existing development workflow with AI."
        },
        {
            icon: "◎",
            title: "Curious Individuals",
            description:
                "Finally start exploring that idea you've been sitting on."
        }

    ];

    /* =========================================
       LEARNING PACKAGES
       ========================================= */

    const PACKAGES = [

        {
            id: "introduction",
            name: "Introduction to Vibe Coding",
            label: "BEGINNER FRIENDLY",
            price: 49,
            duration: "60-minute private session",
            description:
                "Learn the fundamentals and discover what you can create with AI.",
            features: [
                "Understanding AI development tools",
                "Writing effective prompts",
                "Creating a simple project",
                "Understanding AI limitations",
                "Personalized guidance"
            ]
        },

        {
            id: "website",
            name: "Build Your First Website",
            label: "HANDS-ON DEVELOPMENT",
            price: 99,
            duration: "2-hour private session",
            description:
                "Learn by creating a website around your own idea.",
            features: [
                "Website planning and design",
                "HTML, CSS and JavaScript",
                "Interactive functionality",
                "Responsive design",
                "Introduction to publishing"
            ]
        },

        {
            id: "application",
            name: "Build Your First Application",
            label: "PROJECT-BASED LEARNING",
            price: 249,
            duration: "Three 90-minute sessions",
            description:
                "Take a software idea and work toward a functional prototype.",
            features: [
                "Project architecture and planning",
                "Development environment setup",
                "Interface and functionality",
                "GitHub version control",
                "Debugging and testing",
                "Personalized project roadmap"
            ]
        },

        {
            id: "masterclass",
            name: "Vibe Coding Masterclass",
            label: "COMPREHENSIVE LEARNING",
            price: 499,
            duration: "Six 90-minute sessions",
            featured: true,
            description:
                "A personalized program covering the AI-assisted development lifecycle.",
            features: [
                "Advanced prompt engineering",
                "Multi-agent development workflows",
                "Application architecture",
                "UI and UX design",
                "APIs and database fundamentals",
                "GitHub and deployment",
                "Security and quality assurance",
                "Personal development project"
            ]
        },

        {
            id: "mentorship",
            name: "AI Development Mentorship",
            label: "ONGOING PERSONAL SUPPORT",
            price: 199,
            duration: "Per month",
            monthly: true,
            description:
                "Continued guidance as you develop your own independent projects.",
            features: [
                "Four 45-minute sessions monthly",
                "Personal project reviews",
                "Development guidance",
                "Troubleshooting assistance",
                "Architecture recommendations",
                "Personalized learning objectives"
            ]
        }

    ];

    /* =========================================
       HERO ANIMATION EXAMPLES
       ========================================= */

    const HERO_DEMOS = [

        {
            prompt:
                "Build me an application that turns written scripts into natural-sounding speech.",
            name: "SpeechFlow",
            type: "Voice technology concept",
            icon: "≋"
        },

        {
            prompt:
                "Create an intelligent platform that discovers business growth opportunities.",
            name: "GrowthMaster",
            type: "Marketing intelligence concept",
            icon: "↗"
        },

        {
            prompt:
                "Build an AI studio that transforms a portrait into a talking avatar.",
            name: "AvatarMaster",
            type: "Generative AI concept",
            icon: "◎"
        },

        {
            prompt:
                "Create a toolkit that helps AI coding agents build better software.",
            name: "CodexMaster",
            type: "Developer toolkit concept",
            icon: "✦"
        },

        {
            prompt:
                "Build a fantasy world filled with magic, exploration and cinematic storytelling.",
            name: "Black Mage",
            type: "Game development concept",
            icon: "✧"
        }

    ];

    /* =========================================
       INTERACTIVE LAB DEMONSTRATIONS
       ========================================= */

    const LAB_DEMOS = {

        website: {

            prompt:
                "Build a premium website for my photography business with a portfolio and contact form.",

            name: "LUMINA STUDIO",

            headline: "Capture the extraordinary.",

            description:
                "Photography, creativity and visual storytelling.",

            color: "#e9b8a4",

            button: "Explore Portfolio",

            features: [
                "Portfolio Gallery",
                "Responsive Design",
                "Service Packages",
                "Contact Interface"
            ]

        },

        application: {

            prompt:
                "Build a productivity application with tasks, projects and progress tracking.",

            name: "FOCUS OS",

            headline: "Make progress visible.",

            description:
                "Organize your projects and take control of your day.",

            color: "#a78bfa",

            button: "Open Dashboard",

            features: [
                "Task Manager",
                "Project Dashboard",
                "Progress Tracking",
                "Daily Objectives"
            ]

        },

        store: {

            prompt:
                "Create an online store for handmade products with a catalogue and shopping interface.",

            name: "ARTISAN",

            headline: "Made with intention.",

            description:
                "Discover distinctive handmade creations.",

            color: "#fbbf24",

            button: "Explore Collection",

            features: [
                "Product Catalogue",
                "Product Details",
                "Shopping Interface",
                "Store Navigation"
            ]

        },

        automation: {

            prompt:
                "Create an automated workflow that organizes incoming business enquiries.",

            name: "FLOW ENGINE",

            headline: "Work smarter.",

            description:
                "A central workspace for intelligent business workflows.",

            color: "#34d399",

            button: "View Workflows",

            features: [
                "Enquiry Intake",
                "Categorization",
                "Workflow Dashboard",
                "Activity History"
            ]

        },

        game: {

            prompt:
                "Build a fantasy browser game where players explore a magical world and complete quests.",

            name: "ARCANE WORLD",

            headline: "Your adventure begins.",

            description:
                "Explore a mysterious world filled with magic.",

            color: "#60a5fa",

            button: "Begin Adventure",

            features: [
                "World Exploration",
                "Character System",
                "Quest Interface",
                "Inventory Concept"
            ]

        }

    };

    /* =========================================
       INITIALIZATION
       ========================================= */

    function initialize() {

        const root = document.getElementById("vc-page");

        if (!root || root.dataset.initialized) return;

        root.dataset.initialized = "true";

        const $ = selector => root.querySelector(selector);

        const $$ = selector =>
            [...root.querySelectorAll(selector)];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const finePointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        const money = new Intl.NumberFormat(
            CONFIG.locale,
            {
                style: "currency",
                currency: CONFIG.currency,
                currencyDisplay: "narrowSymbol",
                maximumFractionDigits: 0
            }
        );

        const escapeHTML = value =>
            String(value ?? "").replace(
                /[&<>"']/g,
                character => ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                })[character]
            );

        /* =====================================
           RENDER LEARNING CARDS
           ===================================== */

        function renderCards(selector, items, extraClass = "") {

            $(selector).innerHTML = items.map(item => `

                <article class="vc-card vc-reveal ${extraClass}">

                    <div class="vc-icon" aria-hidden="true">
                        ${escapeHTML(item.icon)}
                    </div>

                    <div>

                        <h3>${escapeHTML(item.title)}</h3>

                        <p>${escapeHTML(item.description)}</p>

                    </div>

                </article>

            `).join("");

        }

        renderCards("#vc-learning-grid", LEARNING);

        renderCards("#vc-tool-grid", TOOLS, "vc-tool-card");

        renderCards("#vc-audience-grid", AUDIENCES);

        /* =====================================
           PROJECT PORTFOLIO
           ===================================== */

        function renderProjects(filter = "all") {

            if (!$("#vc-project-grid") || !$("#vc-project-count")) {
                return;
            }

            const projects = PROJECTS.filter(
                project =>
                    filter === "all" ||
                    project.category === filter
            );

            $("#vc-project-count").textContent =
                `${projects.length} project${projects.length === 1 ? "" : "s"}`;

            $$("[data-filter]").forEach(button => {

                button.setAttribute(
                    "aria-pressed",
                    String(button.dataset.filter === filter)
                );

            });

            $("#vc-project-grid").innerHTML =
                projects.map((project,index) => `

                    <article class="vc-project"
                             style="
                                --project-color:${escapeHTML(project.color)};
                                animation-delay:${Math.min(index * 45,300)}ms
                             ">

                        <div class="vc-project-visual">

                            <div class="vc-project-symbol"
                                 aria-hidden="true">
                                ${escapeHTML(project.icon)}
                            </div>

                            ${project.image ? `

                                <img src="${escapeHTML(project.image)}"
                                     alt="${escapeHTML(project.name)} application screenshot"
                                     loading="lazy"
                                     width="640"
                                     height="400">

                            ` : ""}

                            <span class="vc-project-visual-label">
                                ${project.image
                                    ? "PROJECT SCREENSHOT"
                                    : "PROJECT IDENTITY"}
                            </span>

                        </div>

                        <div class="vc-project-content">

                            <span class="vc-project-category">
                                ${escapeHTML(project.label)}
                            </span>

                            <h3>${escapeHTML(project.name)}</h3>

                            <p>${escapeHTML(project.description)}</p>

                            ${project.url ? `

                                <a href="${escapeHTML(project.url)}"
                                   class="vc-project-link">
                                    Explore Project ↗
                                </a>

                            ` : `

                                <span class="vc-project-status">
                                    Independent development project
                                </span>

                            `}

                        </div>

                    </article>

                `).join("");

            $$(".vc-project-visual img").forEach(image => {

                image.addEventListener("error", () => {

                    const visual = image.closest(".vc-project-visual");

                    image.remove();

                    visual.querySelector(
                        ".vc-project-visual-label"
                    ).textContent = "PROJECT IDENTITY";

                }, { once: true });

            });

        }

        $$("[data-filter]").forEach(button => {

            button.addEventListener("click", () => {

                renderProjects(button.dataset.filter);

            });

        });

        renderProjects();

        /* =====================================
           PRICING CARDS
           ===================================== */

        $("#vc-pricing-grid").innerHTML =
            PACKAGES.map(item => `

                <article class="vc-price-card vc-reveal
                    ${item.featured ? "vc-price-featured" : ""}">

                    <div class="vc-price-label">
                        ${escapeHTML(item.label)}
                    </div>

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>${escapeHTML(item.description)}</p>

                    <div class="vc-price">

                        <strong>
                            ${money.format(item.price)}
                            ${item.monthly ? '<small>/mo</small>' : ""}
                        </strong>

                        <small>${escapeHTML(item.duration)}</small>

                    </div>

                    <ul class="vc-checklist">

                        ${item.features.map(feature => `

                            <li>${escapeHTML(feature)}</li>

                        `).join("")}

                    </ul>

                    <button type="button"
                            data-package="${escapeHTML(item.id)}"
                            class="vc-button
                            ${item.featured ? "vc-primary" : "vc-secondary"}">

                        Choose This Package ↗

                    </button>

                </article>

            `).join("");

        const packageSelect = $("#vc-package-select");

        PACKAGES.forEach(item => {

            packageSelect.add(

                new Option(

                    `${item.name} — ${money.format(item.price)}${
                        item.monthly ? "/month" : ""
                    }`,

                    item.id

                )

            );

        });

        packageSelect.add(
            new Option(
                "Not sure — personalized consultation",
                "consultation"
            )
        );

        root.addEventListener("click", event => {

            const button = event.target.closest("[data-package]");

            if (!button) return;

            packageSelect.value = button.dataset.package;

            $("#vc-contact").scrollIntoView({

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        });

        /* =====================================
           HERO TERMINAL ANIMATION
           ===================================== */

        let heroIndex = 0;

        let heroTimer = null;

        let heroTyping = null;

        let heroVisible = true;

        const hero = $(".vc-hero");

        function stopHero() {

            clearTimeout(heroTimer);

            clearTimeout(heroTyping);

            heroTimer = null;

            heroTyping = null;

        }

        function renderHeroDemo() {

            stopHero();

            const demo = HERO_DEMOS[heroIndex];

            const prompt = $("#vc-hero-prompt");

            $("#vc-hero-product").textContent = demo.name;

            $("#vc-hero-product-type").textContent = demo.type;

            $("#vc-hero-product-icon").textContent = demo.icon;

            if (
                reducedMotion.matches ||
                document.hidden ||
                !heroVisible
            ) {

                prompt.textContent = demo.prompt;

                return;

            }

            prompt.textContent = "";

            let index = 0;

            function type() {

                prompt.textContent =
                    demo.prompt.slice(0, ++index);

                if (index < demo.prompt.length) {

                    heroTyping = setTimeout(type, 24);

                }

            }

            type();

            heroTimer = setTimeout(() => {

                heroIndex =
                    (heroIndex + 1) % HERO_DEMOS.length;

                renderHeroDemo();

            }, CONFIG.heroCycle);

        }

        renderHeroDemo();

        if ("IntersectionObserver" in window) {

            new IntersectionObserver(entries => {

                const nextVisible = entries[0].isIntersecting;

                if (nextVisible === heroVisible) return;

                heroVisible = nextVisible;

                renderHeroDemo();

            }).observe(hero);

        }

        document.addEventListener(
            "visibilitychange",
            renderHeroDemo
        );

        reducedMotion.addEventListener(
            "change",
            renderHeroDemo
        );

        /* =====================================
           INTERACTIVE VIBE CODING LAB
           ===================================== */

        let activeLab = "website";

        let labTimer = null;

        let labRun = 0;

        let labRunning = false;

        const labButton = $("#vc-lab-build");

        const labLog = $("#vc-lab-log");

        const labProgress = $("#vc-lab-progress");

        const labPreview = $("#vc-lab-preview");

        const LAB_STEPS = [

            "Analyzing project requirements...",

            "Identifying core functionality...",

            "Planning application architecture...",

            "Generating interface concept...",

            "Preparing implementation structure...",

            "Concept ready for development and testing."

        ];

        function resetLab() {

            clearTimeout(labTimer);

            labRun++;

            labRunning = false;

            labButton.disabled = false;

            labButton.textContent = "✦ Start Building";

            labProgress.style.width = "0%";

            labLog.textContent = "Ready to begin.";

            labPreview.innerHTML = `

                <div class="vc-preview-placeholder">

                    <span>&lt;/&gt;</span>

                    <p>Your concept will appear here.</p>

                </div>

            `;

        }

        function selectLab(type) {

            if (!LAB_DEMOS[type]) return;

            activeLab = type;

            resetLab();

            $("#vc-lab-prompt").textContent =
                LAB_DEMOS[type].prompt;

            $$("[data-lab]").forEach(button => {

                button.setAttribute(
                    "aria-pressed",
                    String(button.dataset.lab === type)
                );

            });

        }

        $$("[data-lab]").forEach(button => {

            button.addEventListener("click", () => {

                selectLab(button.dataset.lab);

            });

        });

        function renderLabPreview(demo) {

            labPreview.innerHTML = `

                <div class="vc-generated-preview"
                     style="--demo-accent:${escapeHTML(demo.color)}">

                    <div class="vc-demo-nav">

                        <strong>${escapeHTML(demo.name)}</strong>

                        <span>CONCEPT</span>

                    </div>

                    <div class="vc-demo-hero">

                        <h3>${escapeHTML(demo.headline)}</h3>

                        <p>${escapeHTML(demo.description)}</p>

                        <span class="vc-demo-button">
                            ${escapeHTML(demo.button)}
                        </span>

                    </div>

                    <div class="vc-demo-features">

                        ${demo.features.map((feature,index) => `

                            <div class="vc-demo-feature">

                                <span>
                                    ${["◈","▦","✦","↗"][index]}
                                </span>

                                ${escapeHTML(feature)}

                            </div>

                        `).join("")}

                    </div>

                    <div class="vc-demo-disclaimer">

                        Simulated interface concept.
                        Not an operational application.

                    </div>

                </div>

            `;

        }

        function startLab() {

            if (labRunning) return;

            resetLab();

            labRunning = true;

            labButton.disabled = true;

            labButton.textContent = "Generating concept...";

            labLog.replaceChildren();

            const currentRun = labRun;

            const demo = LAB_DEMOS[activeLab];

            let step = 0;

            function nextStep() {

                if (currentRun !== labRun) return;

                if (step >= LAB_STEPS.length) {

                    labRunning = false;

                    labButton.disabled = false;

                    labButton.textContent = "↻ Build Again";

                    renderLabPreview(demo);

                    return;

                }

                const line = document.createElement("div");

                line.textContent = `✓ ${LAB_STEPS[step]}`;

                labLog.appendChild(line);

                step++;

                labProgress.style.width =
                    `${step / LAB_STEPS.length * 100}%`;

                if (reducedMotion.matches) {

                    nextStep();

                } else {

                    labTimer = setTimeout(nextStep, 650);

                }

            }

            nextStep();

        }

        labButton.addEventListener("click", startLab);

        selectLab("website");

        /* =====================================
           CONTACT FORM
           ===================================== */

        const form = $("#vc-contact-form");

        const submit = $("#vc-submit");

        const status = $("#vc-form-status");

        let submitting = false;

        function setStatus(message,state = "") {

            status.textContent = message;

            status.dataset.state = state;

        }

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (submitting || !form.reportValidity()) return;

            const data = new FormData(form);

            const name =
                String(data.get("name") || "").trim();

            const email =
                String(data.get("email") || "").trim();

            const goals =
                String(data.get("message") || "").trim();

            const consent =
                data.get("consent") === "on";

            if (!name || goals.length < 10 || !consent) {

                setStatus(
                    "Please complete all required fields.",
                    "error"
                );

                return;

            }

            const selectedPackage = PACKAGES.find(
                item => item.id === data.get("package")
            );

            const packageName = selectedPackage

                ? `${selectedPackage.name} — ${
                    money.format(selectedPackage.price)
                } CAD${selectedPackage.monthly ? "/month" : ""}`

                : "Personalized consultation";

            const payload = {

                name,

                email,

                company: "",

                subject: "General enquiry",

                message: [

                    "VIBE CODING LEARNING ENQUIRY",

                    "",

                    `Experience: ${data.get("experience")}`,

                    `AI tools: ${
                        data.get("tools") || "Not specified"
                    }`,

                    `Package: ${packageName}`,

                    `Availability: ${
                        data.get("availability") || "Not specified"
                    }`,

                    "",

                    "LEARNING GOALS",

                    goals

                ].join("\n"),

                consent,

                website_check: String(
                    data.get("website_check") || ""
                ),

                source: "vibe-coding-page"

            };

            submitting = true;

            submit.disabled = true;

            submit.textContent = "Sending enquiry...";

            form.setAttribute("aria-busy","true");

            setStatus("");

            const controller = new AbortController();

            const timeout = setTimeout(
                () => controller.abort(),
                20000
            );

            try {

                const response = await fetch(

                    CONFIG.contactEndpoint,

                    {

                        method: "POST",

                        credentials: "same-origin",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(payload),

                        signal: controller.signal

                    }

                );

                const result = await response.json();

                if (!response.ok || result.success !== true) {

                    throw new Error("Submission failed");

                }

                form.reset();

                setStatus(

                    "Thank you. Your learning enquiry has " +
                    "been accepted for email delivery.",

                    "success"

                );

            } catch (error) {

                setStatus(

                    "Delivery could not be confirmed. " +
                    "Your information is still in the form. " +
                    "Please try again or email " +
                    "robbiecalvin8@gmail.com directly.",

                    "error"

                );

            } finally {

                clearTimeout(timeout);

                submitting = false;

                submit.disabled = false;

                submit.textContent =
                    "Start My Vibe Coding Journey ↗";

                form.removeAttribute("aria-busy");

            }

        });

        /* =====================================
           FAQ ACCORDION
           ===================================== */

        $$(".vc-faq details").forEach(detail => {

            detail.addEventListener("toggle", () => {

                if (!detail.open) return;

                $$(".vc-faq details").forEach(other => {

                    if (other !== detail) {

                        other.open = false;

                    }

                });

            });

        });

        /* =====================================
           SMOOTH INTERNAL NAVIGATION
           ===================================== */

        root.addEventListener("click", event => {

            const link =
                event.target.closest('a[href^="#vc-"]');

            if (!link) return;

            const target = document.getElementById(
                link.getAttribute("href").slice(1)
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        });

        /* =====================================
           CURSOR REACTIVE CARD LIGHTING
           ===================================== */

        root.addEventListener(

            "pointermove",

            event => {

                if (
                    reducedMotion.matches ||
                    !finePointer.matches
                ) return;

                const card = event.target.closest(".vc-card");

                if (!card) return;

                const rect = card.getBoundingClientRect();

                card.style.setProperty(
                    "--vc-x",
                    `${event.clientX - rect.left}px`
                );

                card.style.setProperty(
                    "--vc-y",
                    `${event.clientY - rect.top}px`
                );

            },

            { passive: true }

        );

        /* =====================================
           MAGNETIC BUTTONS
           ===================================== */

        $$(".vc-magnetic").forEach(button => {

            button.addEventListener("pointermove", event => {

                if (
                    reducedMotion.matches ||
                    !finePointer.matches
                ) return;

                const rect = button.getBoundingClientRect();

                const x =
                    event.clientX - rect.left - rect.width / 2;

                const y =
                    event.clientY - rect.top - rect.height / 2;

                button.style.transform =
                    `translate(${x * .1}px,${y * .1}px)`;

            });

            button.addEventListener("pointerleave", () => {

                button.style.transform = "";

            });

        });

        /* =====================================
           SCROLL REVEAL
           ===================================== */

        if (
            "IntersectionObserver" in window &&
            !reducedMotion.matches
        ) {

            root.classList.add("vc-js");

            const observer = new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.add("vc-visible");

                        observer.unobserve(entry.target);

                    });

                },

                { threshold: .08 }

            );

            $$(".vc-reveal").forEach((element,index) => {

                element.style.setProperty(
                    "--vc-delay",
                    `${(index % 3) * 65}ms`
                );

                observer.observe(element);

            });

            reducedMotion.addEventListener("change", event => {

                if (!event.matches) return;

                observer.disconnect();

                $$(".vc-reveal").forEach(element => {

                    element.classList.add("vc-visible");

                });

                $$(".vc-magnetic").forEach(button => {

                    button.style.transform = "";

                });

            });

        }

        /* =====================================
           ROYAL AMETHYST PARTICLE ENGINE
           ===================================== */

        function initializeParticles() {

            const canvas = $("#vc-particles");

            const context = canvas.getContext("2d");

            if (!context) return;

            let width = 1;

            let height = 1;

            let particles = [];

            let frame = null;

            let lastTime = 0;

            let visible = true;

            const pointer = {

                x: -9999,

                y: -9999

            };

            function resize() {

                const rect = hero.getBoundingClientRect();

                width = Math.max(1,rect.width);

                height = Math.max(1,rect.height);

                const ratio = Math.min(

                    window.devicePixelRatio || 1,

                    2,

                    Math.sqrt(4000000 / (width * height))

                );

                canvas.width = Math.round(width * ratio);

                canvas.height = Math.round(height * ratio);

                context.setTransform(
                    ratio,0,0,ratio,0,0
                );

                const count = width < 650

                    ? Math.floor(CONFIG.particleCount / 2)

                    : CONFIG.particleCount;

                particles = Array.from(

                    { length: count },

                    () => ({

                        x: Math.random() * width,

                        y: Math.random() * height,

                        vx: (Math.random() - .5) * .3,

                        vy: (Math.random() - .5) * .3,

                        size: .5 + Math.random() * 1.7,

                        opacity: .12 + Math.random() * .4

                    })

                );

            }

            function draw(time) {

                frame = null;

                if (
                    reducedMotion.matches ||
                    document.hidden ||
                    !visible
                ) return;

                if (lastTime && time - lastTime < 30) {

                    frame = requestAnimationFrame(draw);

                    return;

                }

                const delta = lastTime

                    ? Math.min(3,(time - lastTime) / 16.67)

                    : 1;

                lastTime = time;

                context.clearRect(0,0,width,height);

                for (const particle of particles) {

                    particle.x += particle.vx * delta;

                    particle.y += particle.vy * delta;

                    const dx = particle.x - pointer.x;

                    const dy = particle.y - pointer.y;

                    const distance = Math.hypot(dx,dy);

                    if (distance > 0 && distance < 130) {

                        const force =
                            (1 - distance / 130) * .7;

                        particle.x += dx / distance * force;

                        particle.y += dy / distance * force;

                    }

                    if (particle.x < 0) particle.x = width;

                    if (particle.x > width) particle.x = 0;

                    if (particle.y < 0) particle.y = height;

                    if (particle.y > height) particle.y = 0;

                    context.beginPath();

                    context.arc(

                        particle.x,

                        particle.y,

                        particle.size,

                        0,

                        Math.PI * 2

                    );

                    context.fillStyle =
                        `rgba(192,132,252,${particle.opacity})`;

                    context.fill();

                }

                for (let i = 0; i < particles.length; i++) {

                    for (
                        let j = i + 1;
                        j < particles.length;
                        j++
                    ) {

                        const a = particles[i];

                        const b = particles[j];

                        const distance = Math.hypot(
                            a.x - b.x,
                            a.y - b.y
                        );

                        if (distance > CONFIG.particleDistance) {

                            continue;

                        }

                        context.beginPath();

                        context.moveTo(a.x,a.y);

                        context.lineTo(b.x,b.y);

                        context.strokeStyle =
                            `rgba(192,132,252,${
                                (1 - distance /
                                CONFIG.particleDistance) * .14
                            })`;

                        context.lineWidth = .7;

                        context.stroke();

                    }

                }

                frame = requestAnimationFrame(draw);

            }

            function synchronize() {

                const shouldRun =

                    !reducedMotion.matches &&

                    !document.hidden &&

                    visible;

                if (!shouldRun) {

                    if (frame !== null) {

                        cancelAnimationFrame(frame);

                        frame = null;

                    }

                    lastTime = 0;

                    return;

                }

                if (frame === null) {

                    frame = requestAnimationFrame(draw);

                }

            }

            hero.addEventListener(

                "pointermove",

                event => {

                    if (!finePointer.matches) return;

                    const rect = hero.getBoundingClientRect();

                    pointer.x = event.clientX - rect.left;

                    pointer.y = event.clientY - rect.top;

                },

                { passive: true }

            );

            hero.addEventListener("pointerleave", () => {

                pointer.x = -9999;

                pointer.y = -9999;

            });

            if ("ResizeObserver" in window) {

                new ResizeObserver(resize).observe(hero);

            } else {

                window.addEventListener("resize",resize);

            }

            if ("IntersectionObserver" in window) {

                new IntersectionObserver(entries => {

                    visible = entries[0].isIntersecting;

                    synchronize();

                }).observe(hero);

            }

            document.addEventListener(
                "visibilitychange",
                synchronize
            );

            reducedMotion.addEventListener(
                "change",
                synchronize
            );

            resize();

            synchronize();

        }

        initializeParticles();

        console.info(

            "[RobbieCalvin] Vibe Coding experience initialized.",

            {

                projects: PROJECTS.length,

                learningAreas: LEARNING.length,

                packages: PACKAGES.length

            }

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize,

            { once: true }

        );

    } else {

        initialize();

    }

})();


/* ===== JS: wpmanagement/script.js ===== */

(() => {

    "use strict";

    /* =============================================
       ROBBIECALVIN.COM
       WORDPRESS MANAGEMENT ENGINE
       ============================================= */

    const CONFIG = {

        currency: "CAD",

        locale: "en-CA",

        // Replace with your actual screenshot URL.
        portfolioScreenshot:
            "/images/showcase/robbiecalvin.webp",

        // Connect to a secure server-side form handler.
        // Never place your Brevo API key in this file.
        submissionEndpoint: "",

        additionalPagePrice: 99,

        particleCount: 65,

        enableParticles: true,

        enableStickyCTA: true

    };

    /* =============================================
       DEVELOPMENT PACKAGES
       ============================================= */

    const BUILD_PLANS = [

        {
            id: "starter",
            name: "Starter",
            price: 499,
            description:
                "For small businesses establishing their online presence.",
            features: [
                "Up to 3 pages",
                "Custom visual design",
                "Mobile responsive design",
                "Contact form",
                "Basic SEO setup",
                "1 revision round",
                "Launch assistance"
            ]
        },

        {
            id: "business",
            name: "Business",
            price: 899,
            featured: true,
            description:
                "For established businesses ready for a stronger online presence.",
            features: [
                "Up to 7 pages",
                "Everything in Starter",
                "Advanced visual design",
                "Blog integration",
                "Analytics integration",
                "Enhanced SEO setup",
                "2 revision rounds"
            ]
        },

        {
            id: "professional",
            name: "Professional",
            price: 1499,
            description:
                "For ambitious businesses requiring a more comprehensive website.",
            features: [
                "Up to 12 pages",
                "Everything in Business",
                "Advanced functionality",
                "Custom animations",
                "Advanced forms",
                "Performance optimization",
                "3 revision rounds",
                "Website training"
            ]
        }

    ];

    /* =============================================
       MONTHLY MANAGEMENT PACKAGES
       ============================================= */

    const CARE_PLANS = [

        {
            id: "essential",
            name: "Essential Care",
            price: 49,
            description:
                "Keep your website maintained and protected.",
            features: [
                "Weekly software update checks",
                "Weekly website backups",
                "Security monitoring",
                "Uptime monitoring",
                "Monthly health report",
                "Email support"
            ]
        },

        {
            id: "business-care",
            name: "Business Care",
            price: 99,
            featured: true,
            description:
                "More proactive management for active businesses.",
            features: [
                "Everything in Essential",
                "Daily backups",
                "Performance monitoring",
                "Database optimization",
                "30 minutes of content edits per month",
                "Priority email support"
            ]
        },

        {
            id: "complete",
            name: "Complete Care",
            price: 199,
            description:
                "Comprehensive support for businesses that depend on their website.",
            features: [
                "Everything in Business Care",
                "2 hours of content edits per month in total",
                "WooCommerce maintenance",
                "Proactive performance optimization",
                "Monthly technical SEO checks",
                "Priority technical assistance"
            ]
        }

    ];

    /* =============================================
       ADDITIONAL SERVICES
       ============================================= */

    const ADDONS = [

        {
            id: "pages",
            name: "Additional website page",
            price: 99,
            display: "$99"
        },

        {
            id: "woocommerce",
            name: "WooCommerce store setup",
            price: 399,
            display: "From $399",
            calculator: true
        },

        {
            id: "booking",
            name: "Online booking integration",
            price: 149,
            display: "From $149",
            calculator: true
        },

        {
            id: "migration",
            name: "Website migration",
            price: 149,
            display: "From $149",
            calculator: true
        },

        {
            id: "redesign",
            name: "Website redesign",
            price: 399,
            display: "From $399"
        },

        {
            id: "audit",
            name: "Technical SEO audit",
            price: 149,
            display: "$149",
            calculator: true
        },

        {
            id: "seo",
            name: "Advanced SEO setup",
            price: 249,
            display: "From $249",
            calculator: true
        },

        {
            id: "speed",
            name: "Speed optimization",
            price: 149,
            display: "From $149",
            calculator: true
        },

        {
            id: "malware",
            name: "Malware removal",
            price: 199,
            display: "From $199"
        },

        {
            id: "custom",
            name: "Custom functionality",
            display: "Custom quote"
        },

        {
            id: "hourly",
            name: "Additional development",
            price: 75,
            display: "$75/hour"
        }

    ];

    /* =============================================
       FEATURE CONTENT
       ============================================= */

    const FEATURES = [

        {
            icon: "◈",
            title: "Custom Visual Design",
            description:
                "A distinctive website that reflects your brand rather than looking like every other business online."
        },

        {
            icon: "▯",
            title: "Responsive by Design",
            description:
                "An experience designed for desktops, tablets and mobile devices."
        },

        {
            icon: "⌕",
            title: "SEO Foundations",
            description:
                "Search-friendly page structure, metadata and technical foundations."
        },

        {
            icon: "⚡",
            title: "Performance Focused",
            description:
                "Optimized assets, efficient layouts and sensible plugin selection."
        },

        {
            icon: "✉",
            title: "Customer Enquiries",
            description:
                "Contact forms and strategically placed calls to action."
        },

        {
            icon: "⚙",
            title: "Easy Content Management",
            description:
                "Update your own text, images and business information through WordPress."
        },

        {
            icon: "▤",
            title: "E-Commerce Ready",
            description:
                "Optional WooCommerce integration to sell products and services online."
        },

        {
            icon: "⌘",
            title: "Complete Ownership",
            description:
                "Your website, your content and your administrative access."
        }

    ];

    const COMMERCE_FEATURES = [

        {
            icon: "▤",
            title: "Product Catalogue",
            description: "Organized products and categories."
        },

        {
            icon: "$",
            title: "Payment Integration",
            description: "Supported payment gateway configuration."
        },

        {
            icon: "↗",
            title: "Shipping Configuration",
            description: "Shipping zones and delivery options."
        },

        {
            icon: "✓",
            title: "Checkout Experience",
            description: "A clear, customer-focused purchase flow."
        },

        {
            icon: "▦",
            title: "Inventory Management",
            description: "Stock and product availability controls."
        },

        {
            icon: "▥",
            title: "Sales Reporting",
            description: "Understand orders and store performance."
        }

    ];

    const EXISTING_FEATURES = [

        {
            icon: "⌕",
            title: "Website Health Assessment",
            description:
                "Identify technical problems, outdated components and improvement opportunities."
        },

        {
            icon: "↻",
            title: "Website Modernization",
            description:
                "Refresh your existing design without unnecessarily rebuilding everything."
        },

        {
            icon: "◇",
            title: "Security & Recovery",
            description:
                "Assess vulnerabilities, resolve issues and establish better protection."
        },

        {
            icon: "⚡",
            title: "Performance Improvements",
            description:
                "Identify bottlenecks and improve loading performance."
        }

    ];

    /* =============================================
       PROCESS
       ============================================= */

    const PROCESS = [

        {
            title: "Tell me about your business",
            description:
                "Share your goals, website requirements and the type of experience you want to create."
        },

        {
            title: "Choose your package",
            description:
                "Select the development and management services that fit your business and budget."
        },

        {
            title: "Design and development",
            description:
                "I'll create your website, configure WordPress and prepare your content and functionality."
        },

        {
            title: "Review and refine",
            description:
                "Review the website and request changes within your selected package."
        },

        {
            title: "Launch your website",
            description:
                "Complete the final checks and make your new website available to customers."
        },

        {
            title: "Keep growing",
            description:
                "Manage your website independently or leave the ongoing maintenance to me."
        }

    ];

    /* =============================================
       FAQ
       ============================================= */

    const FAQ = [

        [
            "Do I need to know how to use WordPress?",
            "No. Your website will be configured for you, and you can choose ongoing management if you prefer not to handle the technical side."
        ],

        [
            "Will I own my website?",
            "Yes. Your project includes administrative access and ownership of your custom website deliverables, subject to third-party software licences."
        ],

        [
            "Do I have to purchase a maintenance plan?",
            "No. Website development and ongoing management are independent services."
        ],

        [
            "Can you manage a website someone else built?",
            "Yes, provided the website passes an initial technical assessment and the necessary administrative access is available."
        ],

        [
            "Is hosting included?",
            "Base packages exclude hosting and domain registration. These can be arranged separately."
        ],

        [
            "Can you build an online store?",
            "Yes. WooCommerce integration is available as an optional upgrade, with pricing based on the complexity of your store."
        ],

        [
            "What happens if my website breaks?",
            "Issues covered by your management agreement will be investigated. Major repairs, pre-existing problems and custom development may require a separate quote."
        ],

        [
            "Can I cancel my management plan?",
            "Management plans are intended to be month-to-month. Cancellation notice and handover terms will be defined in your service agreement."
        ],

        [
            "Are premium plugins included?",
            "Third-party premium licences are separate unless specifically included in your quote."
        ],

        [
            "Can I upgrade later?",
            "Yes. Additional pages, functionality, e-commerce and management services can be added as your business grows."
        ]

    ];

    const COMPARISON = [

        ["Monthly price", "$49", "$99", "$199"],
        ["Software updates", "✓", "✓", "✓"],
        ["Security monitoring", "✓", "✓", "✓"],
        ["Uptime monitoring", "✓", "✓", "✓"],
        ["Backups", "Weekly", "Daily", "Daily"],
        ["Health reports", "✓", "✓", "✓"],
        ["Performance monitoring", "—", "✓", "✓"],
        ["Database optimization", "—", "✓", "✓"],
        ["Monthly content edits", "—", "30 min", "2 hours"],
        ["WooCommerce maintenance", "—", "—", "✓"],
        ["Technical SEO checks", "—", "—", "✓"],
        ["Priority support", "—", "✓", "✓"]

    ];

    const GOALS = [
        "Generate more customer enquiries",
        "Establish a professional online presence",
        "Sell products online",
        "Improve search visibility",
        "Improve website performance",
        "Modernize an existing website",
        "Reduce technical maintenance work"
    ];

    const DESIGNS = [
        "Modern & Minimal",
        "Premium & Luxurious",
        "Bold & Creative",
        "Professional & Corporate",
        "Futuristic & Interactive",
        "Warm & Approachable",
        "Use my existing brand identity",
        "Surprise me"
    ];

    /* =============================================
       INITIALIZATION
       ============================================= */

    function initialize() {

        const root = document.getElementById("rc-wordpress");

        if (!root || root.dataset.initialized) return;

        root.dataset.initialized = "true";

        const $ = selector => root.querySelector(selector);

        const $$ = selector =>
            [...root.querySelectorAll(selector)];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const state = {

            build: "business",

            care: "business-care",

            extras: new Set(),

            pages: 0,

            wizardStep: 0,

            submitting: false

        };

        const money = value =>
            new Intl.NumberFormat(CONFIG.locale, {
                style: "currency",
                currency: CONFIG.currency,
                maximumFractionDigits: 0
            }).format(value);

        const escapeHTML = value =>
            String(value ?? "").replace(
                /[&<>"']/g,
                char => ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                })[char]
            );

        const getBuild = () =>
            BUILD_PLANS.find(plan => plan.id === state.build);

        const getCare = () =>
            CARE_PLANS.find(plan => plan.id === state.care);

        const getExtras = () =>
            ADDONS.filter(addon =>
                addon.calculator && state.extras.has(addon.id)
            );

        function scrollToSection(id) {

            const element = document.getElementById(id);

            if (!element) return;

            element.scrollIntoView({
                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth",
                block: "start"
            });

        }

        /* =============================================
           RENDER FEATURE CARDS
           ============================================= */

        function renderCards(selector, items) {

            $(selector).innerHTML = items.map(item => `

                <article class="wp-card wp-reveal">

                    <div class="wp-icon" aria-hidden="true">
                        ${escapeHTML(item.icon)}
                    </div>

                    <h3>${escapeHTML(item.title)}</h3>

                    <p>${escapeHTML(item.description)}</p>

                </article>

            `).join("");

        }

        renderCards("#wp-development-features", FEATURES);

        renderCards("#wp-commerce-features", COMMERCE_FEATURES);

        $("#wp-existing-features").innerHTML =
            EXISTING_FEATURES.map(item => `

                <article class="wp-existing-card wp-reveal">

                    <div class="wp-icon" aria-hidden="true">
                        ${escapeHTML(item.icon)}
                    </div>

                    <div>
                        <h3>${escapeHTML(item.title)}</h3>
                        <p>${escapeHTML(item.description)}</p>
                    </div>

                </article>

            `).join("");

        /* =============================================
           RENDER PRICING CARDS
           ============================================= */

        function renderPlans(selector, plans, type) {

            $(selector).innerHTML = plans.map(plan => `

                <article class="wp-price-card wp-reveal
                    ${plan.featured ? "wp-featured" : ""}">

                    ${plan.featured ? `
                        <div class="wp-featured-label">
                            RECOMMENDED
                        </div>
                    ` : ""}

                    <h3>${escapeHTML(plan.name)}</h3>

                    <p>${escapeHTML(plan.description)}</p>

                    <div class="wp-plan-price">

                        <strong>${money(plan.price)}</strong>

                        <small>
                            CAD / ${type === "care"
                                ? "month"
                                : "one-time"}
                        </small>

                    </div>

                    <ul class="wp-checklist">

                        ${plan.features.map(feature => `
                            <li>${escapeHTML(feature)}</li>
                        `).join("")}

                    </ul>

                    <button type="button"
                            class="wp-button wp-full
                                ${plan.featured
                                    ? "wp-primary"
                                    : "wp-secondary"}"
                            data-wp-plan-type="${type}"
                            data-wp-plan="${plan.id}">

                        Choose ${escapeHTML(plan.name)} ↗

                    </button>

                </article>

            `).join("");

        }

        renderPlans("#wp-build-plans", BUILD_PLANS, "build");

        renderPlans("#wp-care-plans", CARE_PLANS, "care");

        $("#wp-comparison-table").innerHTML = `

            <thead>
                <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">Essential</th>
                    <th scope="col">Business</th>
                    <th scope="col">Complete</th>
                </tr>
            </thead>

            <tbody>

                ${COMPARISON.map(row => `

                    <tr>

                        <th scope="row">
                            ${escapeHTML(row[0])}
                        </th>

                        ${row.slice(1).map(value => `
                            <td>${escapeHTML(value)}</td>
                        `).join("")}

                    </tr>

                `).join("")}

            </tbody>

        `;

        $("#wp-addon-list").innerHTML =
            ADDONS.map(addon => `

                <div class="wp-addon wp-reveal">

                    <span>${escapeHTML(addon.name)}</span>

                    <strong>${escapeHTML(addon.display)}</strong>

                </div>

            `).join("");

        /* =============================================
           RENDER PROCESS AND FAQ
           ============================================= */

        $("#wp-process-steps").innerHTML =
            PROCESS.map((item, index) => `

                <article class="wp-process-step wp-reveal">

                    <div class="wp-process-number">
                        ${String(index + 1).padStart(2,"0")}
                    </div>

                    <div class="wp-process-content">
                        <h3>${escapeHTML(item.title)}</h3>
                        <p>${escapeHTML(item.description)}</p>
                    </div>

                </article>

            `).join("");

        $("#wp-faq-list").innerHTML =
            FAQ.map(([question, answer]) => `

                <details class="wp-faq-item wp-reveal">

                    <summary>${escapeHTML(question)}</summary>

                    <p>${escapeHTML(answer)}</p>

                </details>

            `).join("");

        $$(".wp-faq-item").forEach(item => {

            item.addEventListener("toggle", () => {

                if (!item.open) return;

                $$(".wp-faq-item").forEach(other => {

                    if (other !== item) other.open = false;

                });

            });

        });

        /* =============================================
           PORTFOLIO SCREENSHOT
           ============================================= */

        const portfolioImage = $("#wp-portfolio-screenshot");

        const portfolioPlaceholder =
            $("#wp-portfolio-placeholder");

        if (portfolioImage && portfolioPlaceholder && CONFIG.portfolioScreenshot) {

            portfolioImage.addEventListener("load", () => {

                portfolioImage.hidden = false;
                portfolioPlaceholder.hidden = true;

            });

            portfolioImage.addEventListener("error", () => {

                portfolioImage.hidden = true;
                portfolioPlaceholder.hidden = false;

            });

            portfolioImage.src = CONFIG.portfolioScreenshot;

        }

        /* =============================================
           MAINTENANCE DASHBOARD SIMULATION
           ============================================= */

        const TASKS = [

            ["Security scan", "No threats detected"],
            ["Scheduled backup", "Complete"],
            ["Performance check", "Complete"],
            ["WordPress core", "Up to date"],
            ["Plugin maintenance", "3 updates available"]

        ];

        $("#wp-uptime-bars").innerHTML =
            Array.from({ length: 30 }, (_, index) => `
                <span style="opacity:${index === 13 ? .35 : .85}">
                </span>
            `).join("");

        function renderMaintenanceTasks(completed = false) {

            $("#wp-maintenance-tasks").innerHTML =
                TASKS.map(([name, status], index) => `

                    <div class="wp-task">

                        <span class="wp-task-indicator"></span>

                        <span>${escapeHTML(name)}</span>

                        <span class="wp-task-status
                            ${index === 4 && !completed
                                ? "wp-task-pending"
                                : ""}">

                            ${index === 4 && completed
                                ? "Up to date"
                                : escapeHTML(status)}

                        </span>

                    </div>

                `).join("");

        }

        renderMaintenanceTasks();

        let maintenanceRunning = false;

        $("#wp-run-maintenance").addEventListener(
            "click",
            async () => {

                if (maintenanceRunning) return;

                maintenanceRunning = true;

                const button = $("#wp-run-maintenance");

                const status = $("#wp-maintenance-status");

                button.disabled = true;

                button.textContent = "Simulating maintenance…";

                const messages = [

                    "Simulating security scan…",

                    "Simulating backup verification…",

                    "Simulating plugin compatibility checks…",

                    "Simulating software updates…",

                    "Simulating performance checks…"

                ];

                for (const message of messages) {

                    status.textContent = message;

                    if (!reducedMotion.matches) {

                        await new Promise(resolve =>
                            setTimeout(resolve, 450)
                        );

                    }

                }

                $("#wp-pending-value").textContent = "0";

                $("#wp-backup-value").textContent = "Just now";

                renderMaintenanceTasks(true);

                status.textContent =
                    "Simulation complete. No live website was modified.";

                button.textContent = "Run Simulation Again ↻";

                button.disabled = false;

                maintenanceRunning = false;

            }
        );

        /* =============================================
           PRICING CALCULATOR
           ============================================= */

        function radioOption(name, id, title, price, suffix = "") {

            return `

                <label class="wp-choice">

                    <input type="radio"
                           name="${name}"
                           value="${id}">

                    <span>${escapeHTML(title)}</span>

                    <strong>
                        ${money(price)}${suffix}
                    </strong>

                </label>

            `;

        }

        $("#wp-calc-build").innerHTML =

            radioOption(
                "wp-calc-build",
                "none",
                "I already have a website",
                0
            ) +

            BUILD_PLANS.map(plan =>
                radioOption(
                    "wp-calc-build",
                    plan.id,
                    plan.name,
                    plan.price
                )
            ).join("");

        $("#wp-calc-care").innerHTML =

            radioOption(
                "wp-calc-care",
                "none",
                "No ongoing management",
                0
            ) +

            CARE_PLANS.map(plan =>
                radioOption(
                    "wp-calc-care",
                    plan.id,
                    plan.name,
                    plan.price,
                    "/mo"
                )
            ).join("");

        $("#wp-calc-extras").innerHTML =
            ADDONS.filter(addon => addon.calculator)
                .map(addon => `

                    <label class="wp-choice">

                        <input type="checkbox"
                               data-wp-addon="${addon.id}">

                        <span>${escapeHTML(addon.name)}</span>

                        <strong>+${money(addon.price)}</strong>

                    </label>

                `).join("");

        function calculateEstimate() {

            const build = getBuild();

            const care = getCare();

            const extras = getExtras();

            const pagesCost =
                state.pages * CONFIG.additionalPagePrice;

            const extrasCost = extras.reduce(
                (total, item) => total + item.price,
                0
            );

            const upfront =
                (build?.price || 0) +
                pagesCost +
                extrasCost;

            const monthly = care?.price || 0;

            return {

                build,

                care,

                extras,

                pages: state.pages,

                pagesCost,

                upfront,

                monthly,

                firstYear: upfront + monthly * 12

            };

        }

        function estimateRow(label, price) {

            return `

                <div class="wp-estimate-row">

                    <span>${escapeHTML(label)}</span>

                    <strong>${escapeHTML(price)}</strong>

                </div>

            `;

        }

        function syncCalculatorControls() {

            $$('input[name="wp-calc-build"]').forEach(input => {

                input.checked = input.value === state.build;

            });

            $$('input[name="wp-calc-care"]').forEach(input => {

                input.checked = input.value === state.care;

            });

            $$("[data-wp-addon]").forEach(input => {

                input.checked =
                    state.extras.has(input.dataset.wpAddon);

            });

            $("#wp-extra-pages").value = state.pages;

            $("#wp-pages-minus").disabled = state.pages === 0;

            $("#wp-pages-plus").disabled = state.pages === 20;

        }

        function updateEstimate() {

            const estimate = calculateEstimate();

            let rows = "";

            if (estimate.build) {

                rows += estimateRow(
                    estimate.build.name + " development",
                    money(estimate.build.price)
                );

            }

            if (estimate.care) {

                rows += estimateRow(
                    estimate.care.name,
                    money(estimate.monthly) + "/mo"
                );

            }

            estimate.extras.forEach(addon => {

                rows += estimateRow(
                    addon.name,
                    money(addon.price)
                );

            });

            if (estimate.pages > 0) {

                rows += estimateRow(
                    estimate.pages + " additional page(s)",
                    money(estimate.pagesCost)
                );

            }

            $("#wp-estimate-items").innerHTML =
                rows || '<p class="wp-small-note">No services selected.</p>';

            $("#wp-upfront-total").textContent =
                money(estimate.upfront);

            $("#wp-monthly-total").textContent =
                money(estimate.monthly) + "/mo";

            $("#wp-year-total").textContent =
                money(estimate.firstYear);

            syncCalculatorControls();

            syncWizardEstimate();

        }

        root.addEventListener("change", event => {

            const input = event.target;

            if (input.name === "wp-calc-build") {

                state.build = input.value;

                updateEstimate();

            }

            if (input.name === "wp-calc-care") {

                state.care = input.value;

                updateEstimate();

            }

            if (input.matches("[data-wp-addon]")) {

                const id = input.dataset.wpAddon;

                if (input.checked) {

                    state.extras.add(id);

                } else {

                    state.extras.delete(id);

                }

                updateEstimate();

            }

        });

        function setPages(value) {

            state.pages = Math.max(
                0,
                Math.min(20, Math.floor(Number(value) || 0))
            );

            updateEstimate();

        }

        $("#wp-pages-minus").addEventListener(
            "click",
            () => setPages(state.pages - 1)
        );

        $("#wp-pages-plus").addEventListener(
            "click",
            () => setPages(state.pages + 1)
        );

        $("#wp-extra-pages").addEventListener(
            "change",
            event => setPages(event.target.value)
        );

        root.addEventListener("click", event => {

            const button = event.target.closest("[data-wp-plan]");

            if (!button) return;

            const type = button.dataset.wpPlanType;

            const id = button.dataset.wpPlan;

            if (type === "build") {

                state.build = id;

            }

            if (type === "care") {

                state.care = id;

                // Existing-site customers should not
                // automatically be charged for a new build.

                if (!root.dataset.buildExplicitlySelected) {

                    state.build = "none";

                }

            }

            if (type === "build") {

                root.dataset.buildExplicitlySelected = "true";

            }

            updateEstimate();

            scrollToSection("wp-calculator");

        });

        $("#wp-copy-estimate").addEventListener(
            "click",
            async () => {

                const estimate = calculateEstimate();

                const text = [

                    "ROBBIECALVIN.COM",

                    "WordPress Project Estimate",

                    "",

                    "Development: " +
                        (estimate.build?.name || "None"),

                    "Management: " +
                        (estimate.care?.name || "None"),

                    "Additional pages: " + estimate.pages,

                    "Extras: " +
                        (estimate.extras.map(item => item.name)
                            .join(", ") || "None"),

                    "",

                    "Upfront: " + money(estimate.upfront),

                    "Monthly: " + money(estimate.monthly),

                    "First year: " + money(estimate.firstYear),

                    "",

                    "All prices in CAD. Estimate only.",

                    "Taxes, hosting, domains and licences excluded."

                ].join("\n");

                try {

                    await navigator.clipboard.writeText(text);

                    $("#wp-copy-status").textContent =
                        "Estimate copied to clipboard.";

                } catch {

                    $("#wp-copy-status").textContent =
                        "Clipboard access unavailable. Please copy the estimate manually.";

                }

            }
        );

        /* =============================================
           PROJECT INTAKE WIZARD
           ============================================= */

        const form = $("#wp-project-form");

        const steps = $$(".wp-wizard-step");

        const backButton = $("#wp-wizard-back");

        const nextButton = $("#wp-wizard-next");

        const submitButton = $("#wp-wizard-submit");

        const formStatus = $("#wp-form-status");

        form.noValidate = true;

        $("#wp-goal-options").innerHTML =
            GOALS.map(goal => `

                <label class="wp-choice">

                    <input type="checkbox"
                           name="goals"
                           value="${escapeHTML(goal)}">

                    <span>${escapeHTML(goal)}</span>

                </label>

            `).join("");

        $("#wp-design-options").innerHTML =
            DESIGNS.map(design => `

                <label class="wp-choice">

                    <input type="radio"
                           name="design"
                           value="${escapeHTML(design)}">

                    <span>${escapeHTML(design)}</span>

                </label>

            `).join("");

        $("#wp-form-build").innerHTML =

            '<option value="none">No development package</option>' +

            BUILD_PLANS.map(plan => `

                <option value="${plan.id}">
                    ${escapeHTML(plan.name)} — ${money(plan.price)}
                </option>

            `).join("");

        $("#wp-form-care").innerHTML =

            '<option value="none">No management package</option>' +

            CARE_PLANS.map(plan => `

                <option value="${plan.id}">
                    ${escapeHTML(plan.name)} — ${money(plan.price)}/mo
                </option>

            `).join("");

        function syncWizardEstimate() {

            const estimate = calculateEstimate();

            $("#wp-form-build").value = state.build;

            $("#wp-form-care").value = state.care;

            $("#wp-form-estimate").innerHTML =

                estimateRow(
                    "Additional pages",
                    String(estimate.pages)
                ) +

                estimate.extras.map(addon =>
                    estimateRow(
                        addon.name,
                        money(addon.price)
                    )
                ).join("") +

                estimateRow(
                    "Estimated upfront",
                    money(estimate.upfront)
                ) +

                estimateRow(
                    "Estimated monthly",
                    money(estimate.monthly) + "/mo"
                );

        }

        $("#wp-form-build").addEventListener(
            "change",
            event => {

                state.build = event.target.value;

                updateEstimate();

            }
        );

        $("#wp-form-care").addEventListener(
            "change",
            event => {

                state.care = event.target.value;

                updateEstimate();

            }
        );

        function showStep(index, focus = true) {

            state.wizardStep = Math.max(
                0,
                Math.min(steps.length - 1, index)
            );

            steps.forEach((step, stepIndex) => {

                step.hidden =
                    stepIndex !== state.wizardStep;

            });

            const percentage = Math.round(
                (state.wizardStep + 1) /
                steps.length * 100
            );

            $("#wp-step-label").textContent =
                "STEP " +
                String(state.wizardStep + 1).padStart(2,"0") +
                " OF " +
                String(steps.length).padStart(2,"0");

            $("#wp-step-percent").textContent =
                percentage + "%";

            $("#wp-wizard-progress-fill").style.width =
                percentage + "%";

            backButton.hidden = state.wizardStep === 0;

            nextButton.hidden =
                state.wizardStep === steps.length - 1;

            submitButton.hidden =
                state.wizardStep !== steps.length - 1;

            formStatus.textContent = "";

            if (focus) {

                const legend =
                    steps[state.wizardStep].querySelector("legend");

                legend.tabIndex = -1;

                legend.focus({ preventScroll: true });

            }

        }

        function validateStep(index) {

            const fields = [

                ...steps[index].querySelectorAll(
                    "input,select,textarea"
                )

            ];

            const invalid = fields.find(
                field => !field.checkValidity()
            );

            if (!invalid) return true;

            showStep(index, false);

            invalid.reportValidity();

            invalid.focus();

            return false;

        }

        nextButton.addEventListener("click", () => {

            if (!validateStep(state.wizardStep)) return;

            showStep(state.wizardStep + 1);

        });

        backButton.addEventListener("click", () => {

            showStep(state.wizardStep - 1);

        });

        function selectService(service) {

            $$('input[name="service"]').forEach(input => {

                input.checked = input.value === service;

            });

        }

        form.addEventListener("change", event => {

            if (event.target.name !== "service") return;

            const service = event.target.value;

            if (
                service === "management" ||
                service === "assessment"
            ) {

                state.build = "none";

            }

            if (service === "assessment") {

                state.care = "none";

            }

            if (service === "woocommerce") {

                state.extras.add("woocommerce");

            }

            updateEstimate();

        });

        $("#wp-use-package").addEventListener(
            "click",
            () => {

                const service = state.extras.has("woocommerce")

                    ? "woocommerce"

                    : state.build !== "none"

                        ? "development"

                        : state.care !== "none"

                            ? "management"

                            : "unsure";

                selectService(service);

                syncWizardEstimate();

                showStep(0, false);

                scrollToSection("wp-intake");

            }
        );

        $$("[data-wp-service]").forEach(button => {

            button.addEventListener("click", () => {

                const service = button.dataset.wpService;

                selectService(service);

                if (service === "management") {

                    state.build = "none";

                    if (state.care === "none") {

                        state.care = "essential";

                    }

                }

                if (service === "assessment") {

                    state.build = "none";

                    state.care = "none";

                    state.extras.clear();

                    state.pages = 0;

                }

                if (service === "woocommerce") {

                    state.extras.add("woocommerce");

                }

                updateEstimate();

                showStep(0, false);

                scrollToSection("wp-intake");

            });

        });

        /* =============================================
           FORM SUBMISSION
           ============================================= */

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (state.submitting) return;

            if (state.wizardStep !== steps.length - 1) {

                if (validateStep(state.wizardStep)) {

                    showStep(state.wizardStep + 1);

                }

                return;

            }

            for (let index = 0; index < steps.length; index++) {

                if (!validateStep(index)) return;

            }

            const data = new FormData(form);

            const estimate = calculateEstimate();

            const payload = {

                service: data.get("service"),

                businessName: data.get("businessName"),

                industry: data.get("industry"),

                website: data.get("website"),

                businessDescription:
                    data.get("businessDescription"),

                goals: data.getAll("goals"),

                requirements: data.get("requirements"),

                design: data.get("design"),

                designNotes: data.get("designNotes"),

                developmentPlan: state.build,

                managementPlan: state.care,

                additionalPages: state.pages,

                addons: estimate.extras.map(item => item.id),

                timeline: data.get("timeline"),

                customerName: data.get("customerName"),

                email: data.get("email"),

                phone: data.get("phone"),

                consent: data.get("consent") === "on",

                estimate: {

                    currency: CONFIG.currency,

                    upfront: estimate.upfront,

                    monthly: estimate.monthly,

                    firstYear: estimate.firstYear

                },

                source: "wordpress-management"

            };

            if (!CONFIG.submissionEndpoint) {

                formStatus.textContent =
                    "Your project details are ready. The enquiry service is not connected yet. No information has been sent.";

                return;

            }

            state.submitting = true;

            submitButton.disabled = true;

            backButton.disabled = true;

            submitButton.textContent = "Submitting enquiry…";

            formStatus.textContent = "";

            const controller = new AbortController();

            const timeout = setTimeout(
                () => controller.abort(),
                15000
            );

            try {

                const response = await fetch(
                    CONFIG.submissionEndpoint,
                    {
                        method: "POST",

                        credentials: "same-origin",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(payload),

                        signal: controller.signal
                    }
                );

                const result = await response.json();

                if (!response.ok || result.success !== true) {

                    throw new Error("Submission failed");

                }

                form.hidden = true;

                $("#wp-form-success").hidden = false;

                $("#wp-form-success").tabIndex = -1;

                $("#wp-form-success").focus();

                form.reset();

            } catch {

                formStatus.textContent =
                    "Your enquiry could not be confirmed. Your information has been preserved in the form. Please try again or contact me directly.";

            } finally {

                clearTimeout(timeout);

                state.submitting = false;

                submitButton.disabled = false;

                backButton.disabled = false;

                submitButton.textContent =
                    "Submit Project Enquiry ↗";

            }

        });

        showStep(0, false);

        updateEstimate();

        /* =============================================
           SMOOTH SECTION NAVIGATION
           ============================================= */

        root.addEventListener("click", event => {

            const link = event.target.closest('a[href^="#wp-"]');

            if (!link) return;

            const id = link.getAttribute("href").slice(1);

            if (!document.getElementById(id)) return;

            event.preventDefault();

            scrollToSection(id);

        });

        /* =============================================
           CARD CURSOR LIGHTING
           ============================================= */

        $$(".wp-card,.wp-service-card,.wp-price-card")
            .forEach(card => {

                card.addEventListener("pointermove", event => {

                    if (reducedMotion.matches) return;

                    const rect = card.getBoundingClientRect();

                    card.style.setProperty(
                        "--wp-x",
                        event.clientX - rect.left + "px"
                    );

                    card.style.setProperty(
                        "--wp-y",
                        event.clientY - rect.top + "px"
                    );

                });

            });

        /* =============================================
           SCROLL REVEAL
           ============================================= */

        if (
            "IntersectionObserver" in window &&
            !reducedMotion.matches
        ) {

            root.classList.add("wp-js");

            const revealObserver = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.add("wp-visible");

                        revealObserver.unobserve(entry.target);

                    });

                },
                {
                    threshold: .08
                }
            );

            $$(".wp-reveal").forEach((element, index) => {

                element.style.setProperty(
                    "--wp-delay",
                    (index % 4) * 65 + "ms"
                );

                revealObserver.observe(element);

            });

            reducedMotion.addEventListener("change", event => {

                if (!event.matches) return;

                revealObserver.disconnect();

                $$(".wp-reveal").forEach(element =>
                    element.classList.add("wp-visible")
                );

            });

        }

        /* =============================================
           SCROLL PROGRESS AND FLOATING CTA
           ============================================= */

        let scrollQueued = false;

        function updateScroll() {

            scrollQueued = false;

            const rect = root.getBoundingClientRect();

            const available =
                Math.max(1, rect.height - window.innerHeight);

            const percentage = Math.max(
                0,
                Math.min(100, -rect.top / available * 100)
            );

            $("#wp-scroll-progress").style.width =
                percentage + "%";

            const hero = $(".wp-hero").getBoundingClientRect();

            const intake =
                $("#wp-intake").getBoundingClientRect();

            const intakeVisible =
                intake.top < window.innerHeight &&
                intake.bottom > 0;

            $("#wp-sticky-cta").hidden =

                !CONFIG.enableStickyCTA ||

                hero.bottom > 0 ||

                intakeVisible ||

                intake.top <= 0 ||

                rect.bottom < 0;

            const timeline =
                $(".wp-timeline").getBoundingClientRect();

            const timelineProgress = Math.max(
                0,
                Math.min(
                    100,
                    (
                        window.innerHeight * .65 -
                        timeline.top
                    ) / Math.max(1, timeline.height) * 100
                )
            );

            $("#wp-timeline-progress").style.height =
                timelineProgress + "%";

        }

        function scheduleScroll() {

            if (scrollQueued) return;

            scrollQueued = true;

            requestAnimationFrame(updateScroll);

        }

        window.addEventListener(
            "scroll",
            scheduleScroll,
            { passive: true }
        );

        window.addEventListener("resize", scheduleScroll);

        updateScroll();

        /* =============================================
           ELECTRIC SAPPHIRE PARTICLE ENGINE
           ============================================= */

        function initializeParticles() {

            if (!CONFIG.enableParticles) return;

            const canvas = $("#wp-particles");

            const hero = $(".wp-hero");

            const ctx = canvas.getContext("2d");

            if (!ctx) return;

            let width = 0;

            let height = 0;

            let particles = [];

            let frame = null;

            let visible = true;

            let lastTime = 0;

            const pointer = {
                x: -9999,
                y: -9999
            };

            function resize() {

                const rect = hero.getBoundingClientRect();

                width = rect.width;

                height = rect.height;

                const ratio = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                canvas.width = Math.round(width * ratio);

                canvas.height = Math.round(height * ratio);

                ctx.setTransform(
                    ratio,0,0,ratio,0,0
                );

                const count = width < 650

                    ? Math.floor(CONFIG.particleCount / 2)

                    : CONFIG.particleCount;

                particles = Array.from(
                    { length: count },
                    () => ({

                        x: Math.random() * width,

                        y: Math.random() * height,

                        vx: (Math.random() - .5) * .35,

                        vy: (Math.random() - .5) * .35,

                        size: .7 + Math.random() * 1.4,

                        opacity: .15 + Math.random() * .45

                    })
                );

            }

            function draw(time) {

                frame = null;

                if (
                    reducedMotion.matches ||
                    document.hidden ||
                    !visible
                ) return;

                const delta = lastTime

                    ? Math.min((time - lastTime) / 16.67, 2)

                    : 1;

                lastTime = time;

                ctx.clearRect(0,0,width,height);

                for (const particle of particles) {

                    particle.x += particle.vx * delta;

                    particle.y += particle.vy * delta;

                    const dx = particle.x - pointer.x;

                    const dy = particle.y - pointer.y;

                    const distance = Math.hypot(dx,dy);

                    if (distance > 0 && distance < 110) {

                        const force =
                            (1 - distance / 110) * .65;

                        particle.x += dx / distance * force;

                        particle.y += dy / distance * force;

                    }

                    if (particle.x < 0) particle.x = width;

                    if (particle.x > width) particle.x = 0;

                    if (particle.y < 0) particle.y = height;

                    if (particle.y > height) particle.y = 0;

                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(106,183,255,${particle.opacity})`;

                    ctx.fill();

                }

                for (let i = 0; i < particles.length; i++) {

                    for (
                        let j = i + 1;
                        j < particles.length;
                        j++
                    ) {

                        const a = particles[i];

                        const b = particles[j];

                        const distance = Math.hypot(
                            a.x - b.x,
                            a.y - b.y
                        );

                        if (distance > 125) continue;

                        ctx.beginPath();

                        ctx.moveTo(a.x,a.y);

                        ctx.lineTo(b.x,b.y);

                        ctx.strokeStyle =
                            `rgba(106,183,255,${(1-distance/125)*.13})`;

                        ctx.lineWidth = .7;

                        ctx.stroke();

                    }

                }

                frame = requestAnimationFrame(draw);

            }

            function synchronizeAnimation() {

                const shouldRun =

                    !reducedMotion.matches &&

                    !document.hidden &&

                    visible;

                if (!shouldRun) {

                    if (frame !== null) {

                        cancelAnimationFrame(frame);

                        frame = null;

                    }

                    lastTime = 0;

                    return;

                }

                if (frame === null) {

                    frame = requestAnimationFrame(draw);

                }

            }

            hero.addEventListener("pointermove", event => {

                const rect = hero.getBoundingClientRect();

                pointer.x = event.clientX - rect.left;

                pointer.y = event.clientY - rect.top;

            });

            hero.addEventListener("pointerleave", () => {

                pointer.x = -9999;

                pointer.y = -9999;

            });

            if ("ResizeObserver" in window) {

                new ResizeObserver(resize).observe(hero);

            } else {

                window.addEventListener("resize",resize);

            }

            if ("IntersectionObserver" in window) {

                new IntersectionObserver(entries => {

                    visible = entries[0].isIntersecting;

                    synchronizeAnimation();

                }).observe(hero);

            }

            document.addEventListener(
                "visibilitychange",
                synchronizeAnimation
            );

            reducedMotion.addEventListener(
                "change",
                synchronizeAnimation
            );

            resize();

            synchronizeAnimation();

        }

        initializeParticles();

        console.info(
            "[RobbieCalvin] WordPress Management initialized."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );

    } else {

        initialize();

    }

})();


/* ===== JS: assets/js/lesson-post.js ===== */
(() => {
  "use strict";
  const button = document.querySelector("[data-copy-link]");
  if (button) button.addEventListener("click", async () => { try { await navigator.clipboard.writeText(location.href); button.textContent = "Link copied"; setTimeout(() => button.textContent = "Copy link", 1600); } catch { button.textContent = "Copy unavailable"; } });
})();


/* ===== JS: assets/js/longform-post.js ===== */
(()=>{const b=document.querySelector('[data-copy-link]');if(b)b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);b.textContent='Link copied';setTimeout(()=>b.textContent='Copy link',1800)}catch{b.textContent='Copy unavailable'}})})();


/* ===== JS: assets/js/podcast-post.js ===== */
(()=>{const b=document.querySelector('[data-copy-link]');if(b)b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);b.textContent='Link copied';setTimeout(()=>b.textContent='Copy episode link',1800)}catch{b.textContent='Copy unavailable'}});const a=document.querySelector('audio'),bars=[...document.querySelectorAll('.podcast-bars i')];if(a&&bars.length){a.addEventListener('play',()=>bars.forEach((x,i)=>x.style.animationPlayState='running'));a.addEventListener('pause',()=>bars.forEach(x=>x.style.animationPlayState='paused'));bars.forEach(x=>x.style.animationPlayState='paused')}})();
