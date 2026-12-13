import Stripe from "npm:stripe@23.0.0";

const base = Deno.env.get("SUPABASE_URL")!;
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const stripeKey = Deno.env.get("RC_STRIPE_LIVE_KEY") || Deno.env.get("RC_ACADEMY_STRIPE_KEY") || "";
const webhookSecret = Deno.env.get("RC_SERVICE_STRIPE_WEBHOOK_SECRET") || Deno.env.get("RC_ACADEMY_STRIPE_WEBHOOK_SECRET") || "";
const stripe = new Stripe(stripeKey, { apiVersion: "2026-09-30.endive", httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 2 });
const cryptoProvider = Stripe.createSubtleCryptoProvider();
const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };

async function db(path: string, method = "GET", body?: unknown) {
  const response = await fetch(`${base}/rest/v1/${path}`, { method, headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!response.ok) throw new Error("Order storage unavailable");
  return response.status === 204 ? null : response.json();
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "POST required" }), { status: 405, headers });
  if (!webhookSecret || !stripeKey) return new Response(JSON.stringify({ error: "Webhook is not configured" }), { status: 503, headers });
  const raw = await req.text();
  let event: Stripe.Event;
  try { event = await stripe.webhooks.constructEventAsync(raw, req.headers.get("stripe-signature") || "", webhookSecret, 300, cryptoProvider); }
  catch { return new Response(JSON.stringify({ error: "Invalid webhook signature" }), { status: 400, headers }); }
  const seen = await db(`rc_service_checkout_events?id=eq.${encodeURIComponent(event.id)}&select=id`);
  if (seen.length) return new Response(JSON.stringify({ received: true, duplicate: true }), { headers });

  const object = event.data.object as Stripe.Checkout.Session;
  const metadata = object.metadata || {};
  if (["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type) && object.payment_status === "paid") {
    if (object.mode !== "payment" || !metadata.service || !metadata.quote_reference || object.currency !== "cad") return new Response(JSON.stringify({ error: "Checkout metadata mismatch" }), { status: 400, headers });
    const amount = object.amount_total || 0;
    await db("rc_service_checkout_events", "POST", { id: event.id, checkout_session_id: object.id, stripe_payment_intent_id: typeof object.payment_intent === "string" ? object.payment_intent : object.payment_intent?.id, quote_reference: metadata.quote_reference, service: metadata.service, customer_email: object.customer_details?.email || "unknown", amount_cents: amount, currency: object.currency, paid_at: new Date().toISOString() });
  } else if (event.type === "charge.refunded") {
    const charge = event.data.object as Stripe.Charge;
    if (charge.refunded && charge.payment_intent) await db(`rc_service_checkout_events?stripe_payment_intent_id=eq.${encodeURIComponent(String(charge.payment_intent))}&status=eq.paid`, "PATCH", { status: "refunded", refunded_at: new Date().toISOString() });
  }
  if (!seen.length && !["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type)) await db("rc_service_checkout_events", "POST", { id: event.id, checkout_session_id: object.id, quote_reference: metadata.quote_reference || event.id, service: metadata.service || "unknown", customer_email: object.customer_details?.email || "unknown", amount_cents: object.amount_total || 0, currency: object.currency || "cad" });
  return new Response(JSON.stringify({ received: true }), { headers });
});
