import Stripe from "npm:stripe@23.0.0";

const origin = "https://robbiecalvin.com";
const cors = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

const catalog = {
  landing: { name: "$100 Landing Page", cents: 10000, price: "price_1Uk8APKA58B154nHp2J42nvb" },
  wordpress: { name: "WordPress Management deposit", cents: 15000, price: "price_1Uk8ASKA58B154nHjqUn320p" },
  seo: { name: "SEO + AEO strategy deposit", cents: 9900, price: "price_1Uk8AUKA58B154nHkvYawlzR" },
  vibe: { name: "Vibe Coding session", cents: 24900, price: "price_1Uk8AXKA58B154nHLDLb6knB" },
  plugin: { name: "Plugin / WooCommerce Work deposit", cents: 9900, price: "price_1Uk8AaKA58B154nHmKubeTCZ" },
  custom: { name: "Custom Website or Product deposit", cents: 45000, price: "price_1Uk8AdKA58B154nH2CMsw9HM" },
} as const;

const testCatalog = {
  landing: { name: "$100 Landing Page", cents: 10000, price: "price_1Uk89L2e2Qg2cQ46rI6nMaDZ" },
  wordpress: { name: "WordPress Management deposit", cents: 15000, price: "price_1Uk89O2e2Qg2cQ46xWEHTX9J" },
  seo: { name: "SEO + AEO strategy deposit", cents: 9900, price: "price_1Uk89R2e2Qg2cQ46hRFccdMc" },
  vibe: { name: "Vibe Coding session", cents: 24900, price: "price_1Uk89U2e2Qg2cQ46UycCIVW3" },
  plugin: { name: "Plugin / WooCommerce Work deposit", cents: 9900, price: "price_1Uk89b2e2Qg2cQ46OpFgewca" },
  custom: { name: "Custom Website or Product deposit", cents: 45000, price: "price_1Uk89e2e2Qg2cQ46BnnoHEU8" },
} as const;

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });

function validEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function handler(req: Request) {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "POST required" }, 405);
  if (req.headers.get("origin") !== origin) return json({ error: "Origin denied" }, 403);

  const testMode = Deno.env.get("RC_STRIPE_TEST_MODE") === "true";
  const stripeKey = testMode
    ? Deno.env.get("RC_STRIPE_TEST_KEY") || ""
    : Deno.env.get("RC_STRIPE_LIVE_KEY") || Deno.env.get("RC_ACADEMY_STRIPE_KEY") || "";
  const resendKey = Deno.env.get("RESEND_API_KEY") || "";
  const from = Deno.env.get("RESEND_FROM") || "Robbie Calvin <orders@notify.robbiecalvin.com>";
  const recipient = Deno.env.get("RC_INTAKE_RECIPIENT") || "";
  if (testMode ? !/^rk_test_|^sk_test_/.test(stripeKey) : !/^rk_live_|^sk_live_/.test(stripeKey)) {
    return json({ error: testMode ? "Test payments are being configured." : "Payments are being configured." }, 503);
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const key = String(body.service || "") as keyof typeof catalog;
  const item = (testMode ? testCatalog : catalog)[key];
  const email = body.email;
  const name = String(body.name || "").trim();
  if (!item || !validEmail(email) || !name || name.length > 100) return json({ error: "Please check your service, name, and email." }, 400);

  const stripe = new Stripe(stripeKey, { apiVersion: "2026-09-30.endive", httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 2 });
  const reference = String(body.quote_reference || "").slice(0, 40);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    // Sandbox Prices do not yet have tax codes; preserve the existing live tax behavior.
    automatic_tax: { enabled: !testMode },
    customer_email: email,
    client_reference_id: reference || undefined,
    metadata: { quote_reference: reference, service: key, customer_name: name },
    line_items: [{ quantity: 1, price: item.price }],
    success_url: `${origin}/intake/?checkout=success&reference=${encodeURIComponent(reference)}`,
    cancel_url: `${origin}/intake/?checkout=cancelled&reference=${encodeURIComponent(reference)}`,
  });
  if (!session.url) return json({ error: "Checkout is temporarily unavailable." }, 503);

  if (resendKey && recipient) {
    await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" }, body: JSON.stringify({
      from, to: [recipient], subject: `New project intake ${reference}`, text: `${name} (${email}) selected ${item.name}.\n\nBrief: ${String(body.brief || "").slice(0, 3000)}\n\nCheckout session: ${session.id}`,
    }) });
  }
  return json({ url: session.url, reference });
}

Deno.serve(handler);
