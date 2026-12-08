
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
