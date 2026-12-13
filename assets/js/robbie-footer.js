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
