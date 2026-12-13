(() => {
  "use strict";

  const form = document.querySelector("#intake-form");
  if (!form) return;
  const steps = [...document.querySelectorAll(".intake-step")];
  const progressFill = document.querySelector("#progress-fill");
  const stepLabel = document.querySelector("#step-label");
  const progressPercent = document.querySelector("#progress-percent");
  const nextButton = document.querySelector("#next-button");
  const backButton = document.querySelector("#back-button");
  const liveSummary = document.querySelector("#live-summary");
  const dynamicQuestions = document.querySelector("#dynamic-questions");
  const paymentNote = document.querySelector("#payment-note");
  const reviewSummary = document.querySelector("#review-summary");
  const paymentLabel = document.querySelector("#payment-cta-label");
  const paymentCopy = document.querySelector("#payment-copy");
  const API_ENDPOINT = "https://agyzmgltyyuriajstsmx.supabase.co/functions/v1/service-checkout";
  let currentStep = 1;
  let quoteReference = "";

  const SERVICES = {
    landing: { label: "$100 Landing Page", estimate: 100, payment: "upfront", note: "This focused fixed-price offer is paid upfront before work begins.", question: "What should this page help people do?", choices: ["Understand a service", "Book or enquire", "Sell a product", "Promote a campaign"] },
    wordpress: { label: "WordPress Management", estimate: 499, payment: "deposit", deposit: 150, note: "WordPress builds start with a $150 deposit. Ongoing care is quoted separately and billed monthly.", question: "What do you need most right now?", choices: ["A new WordPress website", "Ongoing maintenance and security", "Content or performance help", "WooCommerce support"] },
    seo: { label: "SEO + AEO", estimate: 299, payment: "deposit", deposit: 99, note: "Strategy projects start with a $99 deposit. Any ongoing monthly work is agreed separately.", question: "Where is visibility most important?", choices: ["Google search", "AI answers and recommendations", "Local search", "A full visibility review"] },
    vibe: { label: "Vibe Coding", estimate: 249, payment: "upfront", note: "Learning and guided-build packages are paid upfront so the first session can be scheduled immediately.", question: "What are you hoping to build or learn?", choices: ["Learn the fundamentals", "Build a website", "Build an application", "Create an automation"] },
    plugin: { label: "Plugin / WooCommerce Work", estimate: 249, payment: "deposit", deposit: 99, note: "Custom plugin and store work starts with a $99 deposit. The final quote follows technical review.", question: "What needs to work better?", choices: ["Product catalogue workflows", "A custom plugin", "WooCommerce operations", "An integration or automation"] },
    custom: { label: "Custom Website or Product", estimate: 1495, payment: "deposit", deposit: 450, note: "Custom projects start with a 30% deposit. The final quote is confirmed after the scope review.", question: "What kind of project is this?", choices: ["A website or redesign", "A software product", "A business system", "Something I’m still defining"] }
  };

  const money = value => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(value);
  const selectedService = () => form.elements.service?.value ? SERVICES[form.elements.service.value] : null;

  function renderQuestions() {
    const service = selectedService();
    if (!service) { dynamicQuestions.innerHTML = ""; return; }
    const previousGoal = form.elements.goal?.value || "";
    document.querySelector("#scope-helper").textContent = `A few focused details about ${service.label.toLowerCase()} will make the estimate more useful.`;
    dynamicQuestions.innerHTML = `<label class="intake-field"><span>${service.question}</span><select name="goal" required><option value="">Choose one</option>${service.choices.map(choice => `<option>${choice}</option>`).join("")}</select></label>`;
    if (previousGoal && service.choices.includes(previousGoal)) form.elements.goal.value = previousGoal;
    paymentNote.textContent = service.note;
  }

  function updateSummary() {
    const service = selectedService();
    if (!service) { liveSummary.innerHTML = "<span>Select a direction to begin.</span>"; return; }
    const goal = form.elements.goal?.value || "Not selected yet";
    liveSummary.innerHTML = `<div class="live-title">${service.label}</div><div class="live-line"><span>Starting scope</span><strong>${money(service.estimate)}</strong></div><div class="live-line"><span>Payment</span><strong>${service.payment === "deposit" ? `${money(service.deposit)} deposit` : "Paid upfront"}</strong></div><div class="live-line"><span>Direction</span><strong>${goal}</strong></div>`;
  }

  function updateProgress() {
    const percent = currentStep / steps.length * 100;
    progressFill.style.width = `${percent}%`;
    stepLabel.textContent = `Step ${currentStep} of ${steps.length}`;
    progressPercent.textContent = `${Math.round(percent)}%`;
    backButton.style.visibility = currentStep === 1 ? "hidden" : "visible";
    nextButton.innerHTML = currentStep === steps.length ? "Review quote <span>→</span>" : "Continue <span>→</span>";
  }

  function showStep(step) {
    currentStep = Math.max(1, Math.min(steps.length, step));
    steps.forEach(item => item.classList.toggle("is-active", Number(item.dataset.step) === currentStep));
    updateProgress();
    updateSummary();
    if (currentStep === steps.length) renderReview();
    window.scrollTo({ top: document.querySelector(".intake-shell").offsetTop - 90, behavior: "smooth" });
  }

  function renderReview() {
    const service = selectedService();
    if (!service) return;
    const total = service.payment === "deposit" ? service.deposit : service.estimate;
    const paymentText = service.payment === "deposit" ? `${money(service.deposit)} deposit now` : `${money(service.estimate)} paid upfront`;
    if (!quoteReference) quoteReference = `RC-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    reviewSummary.innerHTML = `<div class="review-row"><span>Quote reference</span><strong>${quoteReference}</strong></div><div class="review-row"><span>Service</span><strong>${service.label}</strong></div><div class="review-row"><span>Goal</span><strong>${form.elements.goal?.value || "To be confirmed"}</strong></div><div class="review-row"><span>Starting estimate</span><strong>${money(service.estimate)}</strong></div><div class="review-row review-total"><span>Due to begin</span><strong>${money(total)}</strong></div>`;
    paymentLabel.textContent = `${paymentText} — ready for secure Stripe checkout`;
    paymentCopy.textContent = "Your payment will open in Stripe Checkout. Your card details never pass through this site.";
  }

  function validStep() {
    const active = steps[currentStep - 1];
    const required = [...active.querySelectorAll("[required]")];
    for (const field of required) {
      if (!field.checkValidity()) { field.reportValidity(); return false; }
    }
    if (currentStep === 1 && !selectedService()) { alert("Choose the direction that fits best to continue."); return false; }
    return true;
  }

  const requestedService = new URLSearchParams(window.location.search).get("service");
  if (requestedService && SERVICES[requestedService]) {
    const option = form.querySelector(`input[name="service"][value="${requestedService}"]`);
    if (option) {
      option.checked = true;
      renderQuestions();
      updateSummary();
    }
  }

  form.addEventListener("change", event => {
    if (event.target?.name === "service") renderQuestions();
    updateSummary();
  });
  nextButton.addEventListener("click", async () => {
    if (!validStep()) return;
    if (currentStep !== steps.length) return showStep(currentStep + 1);
    nextButton.disabled = true;
    nextButton.innerHTML = "Opening secure checkout…";
    try {
      const serviceKey = form.elements.service.value;
      const service = SERVICES[serviceKey];
      const payload = Object.fromEntries(new FormData(form).entries());
      payload.quote_reference = quoteReference;
      payload.amount_cents = Math.round((service.payment === "deposit" ? service.deposit : service.estimate) * 100);
      payload.currency = "cad";
      const response = await fetch(API_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.url) throw new Error(result.error || "Checkout is temporarily unavailable.");
      window.location.assign(result.url);
    } catch (error) {
      paymentCopy.textContent = error.message || "Checkout is temporarily unavailable. Please try again or contact Robbie.";
      nextButton.disabled = false;
      nextButton.innerHTML = "Try secure checkout <span>→</span>";
    }
  });
  backButton.addEventListener("click", () => showStep(currentStep - 1));
  renderQuestions(); updateProgress(); updateSummary();
})();
