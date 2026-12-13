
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
