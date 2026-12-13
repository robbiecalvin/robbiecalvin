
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
