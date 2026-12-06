import type { VercelRequest, VercelResponse } from "@vercel/node";

// Best-effort per-instance rate limit (resets on cold start). Real protection is the honeypot + validation.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Same-site requests only
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin) {
    try {
      if (new URL(origin).host !== host) return res.status(403).json({ error: "Forbidden" });
    } catch {
      return res.status(403).json({ error: "Forbidden" });
    }
  }

  const ip = String(req.headers["x-forwarded-for"] ?? "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) return res.status(429).json({ error: "Too many requests. Please try again later." });
  recent.push(now);
  hits.set(ip, recent);

  const b = (req.body ?? {}) as Record<string, unknown>;
  // Honeypot: pretend success so bots move on
  if (str(b.website, 200)) return res.status(200).json({ ok: true });

  const name = str(b.name, 100);
  const phone = str(b.phone, 30);
  const email = str(b.email, 200);
  const suburb = str(b.suburb, 100);
  const service = str(b.service, 60);
  const message = str(b.message, 2000);

  if (!name || !phone || !email || !suburb || !service || !message)
    return res.status(400).json({ error: "Please fill in all fields." });
  // "suburb" holds the full property address (kept under the old name so TradeFlow's enquiry column and inbox stay the same)
  if (suburb.length < 6 || !/\d/.test(suburb) || !/[a-z]/i.test(suburb))
    return res.status(400).json({ error: "Please enter the full property address, including the street number." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "That email doesn't look right." });
  if (!/^[\d\s+()-]{6,30}$/.test(phone)) return res.status(400).json({ error: "That phone number doesn't look right." });

  // Two places the enquiry can go: TradeFlow (enquiries inbox) and email. The visitor sees success if either works.
  const tfUrl = process.env.TRADEFLOW_SUPABASE_URL;
  const tfAnon = process.env.TRADEFLOW_SUPABASE_ANON_KEY;
  const tfKey = process.env.TRADEFLOW_ENQUIRY_KEY;
  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL;
  const tfConfigured = !!(tfUrl && tfAnon && tfKey);
  const emailConfigured = !!(key && to && from);
  if (!tfConfigured && !emailConfigured) {
    console.error("Quote delivery not configured");
    return res.status(500).json({ error: "Sorry, quotes are temporarily unavailable. Please call us instead." });
  }

  const sendToTradeflow = async () => {
    if (!tfConfigured) return false;
    try {
      const r = await fetch(`${tfUrl}/rest/v1/rpc/submit_website_enquiry`, {
        method: "POST",
        headers: { apikey: tfAnon!, Authorization: `Bearer ${tfAnon}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          p_key: tfKey,
          p_name: name,
          p_phone: phone,
          p_email: email,
          p_suburb: suburb,
          p_service: service,
          p_message: message,
        }),
      });
      if (!r.ok) console.error("TradeFlow intake error", r.status);
      return r.ok;
    } catch (e) {
      console.error("TradeFlow intake failed", e);
      return false;
    }
  };

  const sendEmail = async () => {
    if (!emailConfigured) return false;
    const html = `<h2>New DLEC quote request</h2>
<p><b>Name:</b> ${esc(name)}<br><b>Phone:</b> ${esc(phone)}<br><b>Email:</b> ${esc(email)}<br><b>Address:</b> ${esc(suburb)}<br><b>Service:</b> ${esc(service)}</p>
<p>${esc(message).replace(/\n/g, "<br>")}</p>`;
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: `Quote request: ${service} – ${name.replace(/[\r\n]/g, " ")}`,
          html,
        }),
      });
      if (!r.ok) console.error("Resend error", r.status);
      return r.ok;
    } catch (e) {
      console.error("Resend failed", e);
      return false;
    }
  };

  const [savedToTradeflow, emailed] = await Promise.all([sendToTradeflow(), sendEmail()]);
  if (!savedToTradeflow && !emailed) {
    return res.status(502).json({ error: "Couldn't send your request. Please try again or call us." });
  }
  return res.status(200).json({ ok: true });
}
