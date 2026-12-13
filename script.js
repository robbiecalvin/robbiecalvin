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