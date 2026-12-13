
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
