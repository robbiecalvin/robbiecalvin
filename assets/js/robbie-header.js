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
