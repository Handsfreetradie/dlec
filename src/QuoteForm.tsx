import { useState, type FormEvent } from "react";
import { SERVICES } from "./config";

type Status = "idle" | "sending" | "done" | "error";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const wanted = new URLSearchParams(window.location.search).get("service") ?? "";
  const startService = SERVICES.some((s) => s.title === wanted) ? wanted : "";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-done" role="status">
        <h3>Thanks, we've got it.</h3>
        <p>We'll be in touch shortly to talk through your job.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="row">
        <label>
          Name
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required maxLength={30} autoComplete="tel" />
        </label>
      </div>
      <div className="row">
        <label>
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
        <label>
          Property address
          <input name="suburb" required maxLength={100} autoComplete="street-address" placeholder="Street number, street, suburb" />
        </label>
      </div>
      <label>
        What do you need?
        <select name="service" required defaultValue={startService}>
          <option value="" disabled>Choose one</option>
          {SERVICES.map((s) => (
            <option key={s.title}>{s.title}</option>
          ))}
          <option>Not sure / other</option>
        </select>
      </label>
      <label>
        Tell us about the job
        <textarea name="message" rows={4} required maxLength={2000} />
      </label>
      {/* Honeypot: hidden from people, bots fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a free quote"}
      </button>
    </form>
  );
}
