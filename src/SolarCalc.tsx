import { useState, type FormEvent } from "react";

// Rough sizing only. Assumptions are stated on the page so nobody mistakes this for a design.
const RATE = 0.3; // blended $/kWh used only to turn a bill into kWh when the visitor has no kWh figure
const SUN_HOURS = 4; // approx. peak sun hours/day for the NSW South Coast
const LOSSES = 0.8; // inverter, wiring, heat, dust
const ORIENT: Record<string, number> = { north: 1, eastwest: 0.85, south: 0.7, unsure: 0.9 };
const half = (n: number) => Math.round(n * 2) / 2;

type Result = { kwLow: number; kwHigh: number; batLow: number; batHigh: number; daily: number; battery: boolean };

export default function SolarCalc() {
  const [mode, setMode] = useState<"bill" | "kwh">("bill");
  const [amount, setAmount] = useState("");
  const [roof, setRoof] = useState("north");
  const [battery, setBattery] = useState(true);
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState("");
  const [lead, setLead] = useState<"closed" | "open" | "sending" | "done">("closed");
  const [leadErr, setLeadErr] = useState("");

  function calc(e: FormEvent) {
    e.preventDefault();
    const n = parseFloat(amount);
    if (!isFinite(n) || n <= 0) return setErr(mode === "bill" ? "Enter your bill amount in dollars." : "Enter your daily kWh.");
    const daily = mode === "bill" ? n / (RATE * 91) : n; // quarterly bill ≈ 91 days
    if (daily < 2 || daily > 150) return setErr("That looks off. Check the figure on your bill and try again.");
    setErr("");
    const yieldPerKw = SUN_HOURS * LOSSES * ORIENT[roof];
    const kwLow = Math.max(3, half((daily * 0.7) / yieldPerKw));
    const kwHigh = Math.max(kwLow + 1, half(daily / yieldPerKw));
    setRes({
      kwLow,
      kwHigh,
      daily,
      battery,
      batLow: Math.max(5, half(daily * 0.4)),
      batHigh: Math.max(7, half(daily * 0.6)),
    });
    setLead("closed");
  }

  const summary = () =>
    res
      ? `Solar calculator estimate: about ${Math.round(res.daily)} kWh/day, roof: ${roof}, ` +
        `${res.kwLow}-${res.kwHigh} kW solar` +
        (res.battery ? `, ${res.batLow}-${res.batHigh} kWh battery.` : ", no battery.") +
        (mode === "bill" ? ` (From a $${amount} quarterly bill.)` : "")
      : "";

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries());
    setLead("sending");
    setLeadErr("");
    try {
      const r = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, service: "Solar & Battery", message: summary() }),
      });
      const b = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(b.error || "Something went wrong. Please try again.");
      setLead("done");
    } catch (x) {
      setLeadErr(x instanceof Error ? x.message : "Something went wrong. Please try again.");
      setLead("open");
    }
  }

  return (
    <div className="solar">
      <form className="form solar-in" onSubmit={calc}>
        <div className="seg" role="group" aria-label="What do you know?">
          <button type="button" className={mode === "bill" ? "on" : ""} onClick={() => setMode("bill")}>Quarterly bill ($)</button>
          <button type="button" className={mode === "kwh" ? "on" : ""} onClick={() => setMode("kwh")}>Daily kWh</button>
        </div>
        <label>
          {mode === "bill" ? "Your electricity bill (3 months)" : "Average daily usage (kWh)"}
          <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={mode === "bill" ? "e.g. 600" : "e.g. 18"} />
        </label>
        <label>
          Main roof faces
          <select value={roof} onChange={(e) => setRoof(e.target.value)}>
            <option value="north">North</option>
            <option value="eastwest">East or west</option>
            <option value="south">South</option>
            <option value="unsure">Not sure</option>
          </select>
        </label>
        <label className="chk">
          <input type="checkbox" checked={battery} onChange={(e) => setBattery(e.target.checked)} /> Include a battery
        </label>
        {err && <p className="form-error" role="alert">{err}</p>}
        <button className="btn">Work it out</button>
      </form>

      <div className="solar-out" aria-live="polite">
        {!res ? (
          <p className="solar-hint">Pop in your bill and we'll give you a rough idea of the system size that suits.</p>
        ) : (
          <>
            <p className="eyebrow">Rough size for your home</p>
            <p className="big">{res.kwLow}–{res.kwHigh} kW <span>of solar panels</span></p>
            {res.battery && <p className="big">{res.batLow}–{res.batHigh} kWh <span>of battery</span></p>}
            <p className="fine">
              Indication only, based on about {Math.round(res.daily)} kWh a day and roughly {SUN_HOURS} hours of good sun daily
              {mode === "bill" ? ` (bill converted at about ${Math.round(RATE * 100)}c per kWh)` : ""}. The right system depends on your roof, shading,
              switchboard and network limits, so we confirm it on site. No prices or savings are quoted here.
            </p>
            {lead === "closed" && <button className="btn" onClick={() => setLead("open")}>Get a proper quote</button>}
            {lead === "done" && <p className="form-done" role="status">Thanks, we've got your details and this estimate. We'll be in touch shortly.</p>}
            {(lead === "open" || lead === "sending") && (
              <form className="form" onSubmit={send}>
                <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
                <label>Phone<input name="phone" type="tel" required maxLength={30} autoComplete="tel" /></label>
                <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
                <label>Property address<input name="suburb" required maxLength={100} autoComplete="street-address" placeholder="Street number, street, suburb" /></label>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
                {leadErr && <p className="form-error" role="alert">{leadErr}</p>}
                <button className="btn" disabled={lead === "sending"}>{lead === "sending" ? "Sending…" : "Send my details"}</button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
