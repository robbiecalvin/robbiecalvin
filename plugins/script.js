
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
