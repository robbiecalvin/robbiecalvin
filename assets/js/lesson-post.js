(() => {
  "use strict";
  const button = document.querySelector("[data-copy-link]");
  if (button) button.addEventListener("click", async () => { try { await navigator.clipboard.writeText(location.href); button.textContent = "Link copied"; setTimeout(() => button.textContent = "Copy link", 1600); } catch { button.textContent = "Copy unavailable"; } });
})();
