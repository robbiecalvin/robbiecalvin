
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
