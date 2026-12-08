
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
