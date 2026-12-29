import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import Header from "../framework/Header";
import Footer from "../framework/Footer";
import OfficeMap from "../framework/OfficeMap";
import { setPageMeta } from "../framework/seo";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const PHONE = "+91 75488 73688";
const EMAIL = "itteam@sess.co.in";
const WHATSAPP = "https://wa.me/917548873688";
const MAP_URL = "https://maps.app.goo.gl/odS8uhexwdionRs16";

const SERVICES = [
  "AI Agents Development & Deployment",
  "ERP Software & Implementation",
  "Software Development",
  "Web Design & Development",
  "Mobile App Development",
  "Digital Marketing & SEO",
  "Bulk SMS & Email Marketing",
  "Not sure yet",
];
const STARTS = ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"];
const METHODS = ["WhatsApp", "Phone call", "Email"];

const EMPTY = { name: "", email: "", phone: "", service: "", start: "", contactMethod: "WhatsApp", message: "" };

const ic = (d) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const CHANNELS = [
  { label: "Call us", value: PHONE, href: "tel:+917548873688", tone: "#38bdf8", icon: ic("M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z") },
  { label: "WhatsApp", value: PHONE, href: WHATSAPP, tone: "#22c55e", external: true, icon: ic("M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.2A8 8 0 1 1 21 12Z") },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, tone: "#a78bfa", icon: ic("M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6Zm0 1 10 7 10-7") },
  { label: "Office", value: "Iyyappanthangal, Chennai", href: MAP_URL, tone: "#f472b6", external: true, icon: ic("M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z") },
];

const NEXT = [
  { t: "We read your message", d: "Our team looks at what you need." },
  { t: "We call or WhatsApp you", d: "A short talk to understand your business." },
  { t: "You get a clear plan", d: "Scope and a fixed monthly price. No contract." },
];

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null

  useEffect(() => {
    window.scrollTo(0, 0);
    setPageMeta({
      title: "Contact SESS IT | AI, ERP & Software Company in Chennai",
      description: "Talk to SESS IT in Iyyappanthangal, Chennai about AI agents, ERP software, websites, mobile apps or digital marketing. Call or WhatsApp +91 75488 73688 or email itteam@sess.co.in.",
    });
  }, []);

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const pick = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) throw new Error("EmailJS environment variables are missing");
      // Field names kept from the old form so the EmailJS template keeps working:
      // role = service needed, purpose = when to start.
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          role: form.service,
          phone: form.phone || "Not specified",
          purpose: form.start || "Not specified",
          contactMethod: form.contactMethod,
          subject: `Website enquiry: ${form.service}`,
          message: form.message,
        },
        PUBLIC_KEY
      );
      setStatus("success");
      setForm(EMPTY);
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Header />
      <main className="ag-ct">
        <div className="ag-ct__aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="ag-ct__dots" aria-hidden="true" />

        <div className="ag-ct__inner">
          {/* left: intro + ways to reach us */}
          <div className="ag-ct__intro">
            <p className="ag-eyebrow"><span className="ag-dot" /> Contact us</p>
            <h1>Let&rsquo;s talk about <span className="ag-grad-text">your project.</span></h1>
            <p className="ag-ct__lead">
              Tell us what you need: an AI agent, ERP, software, a website, an app or marketing.
              Our team in Chennai will get back to you.
            </p>

            <div className="ag-ct__channels">
              {CHANNELS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="ag-ct__channel"
                  style={{ "--tone": c.tone }}
                  {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className="ag-ct__channel-ic">{c.icon}</span>
                  <span><small>{c.label}</small>{c.value}</span>
                </a>
              ))}
            </div>

            <div className="ag-ct__next">
              <p className="ag-ct__next-title">What happens next</p>
              <ol>
                {NEXT.map((n, i) => (
                  <li key={n.t} style={{ "--i": i }}>
                    <b>{i + 1}</b>
                    <span><strong>{n.t}</strong>{n.d}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* right: the form */}
          <form className="ag-ct__form" onSubmit={submit}>
            <h2>Send us a message</h2>
            <p className="ag-ct__form-sub">Fields marked * are required.</p>

            <div className="ag-ct__row">
              <label className="ag-ct__field">
                <span>Your name *</span>
                <input name="name" required value={form.name} onChange={set} placeholder="Your full name" autoComplete="name" />
              </label>
              <label className="ag-ct__field">
                <span>Phone</span>
                <input name="phone" type="tel" value={form.phone} onChange={set} placeholder="Your phone number" autoComplete="tel" />
              </label>
            </div>

            <label className="ag-ct__field">
              <span>Email *</span>
              <input name="email" type="email" required value={form.email} onChange={set} placeholder="you@company.com" autoComplete="email" />
            </label>

            <label className="ag-ct__field">
              <span>What do you need? *</span>
              <select name="service" required value={form.service} onChange={set}>
                <option value="" disabled>Choose a service</option>
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>

            <div className="ag-ct__field">
              <span id="ct-start">When do you want to start?</span>
              <div className="ag-ct__pills" role="radiogroup" aria-labelledby="ct-start">
                {STARTS.map((s) => (
                  <button type="button" key={s} role="radio" aria-checked={form.start === s} className={form.start === s ? "is-on" : ""} onClick={() => pick("start", s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="ag-ct__field">
              <span id="ct-method">How should we reach you?</span>
              <div className="ag-ct__pills" role="radiogroup" aria-labelledby="ct-method">
                {METHODS.map((m) => (
                  <button type="button" key={m} role="radio" aria-checked={form.contactMethod === m} className={form.contactMethod === m ? "is-on" : ""} onClick={() => pick("contactMethod", m)}>{m}</button>
                ))}
              </div>
            </div>

            <label className="ag-ct__field">
              <span>Tell us about your business *</span>
              <textarea name="message" rows="4" required value={form.message} onChange={set} placeholder="What does your business do, and what should we build or improve?" />
            </label>

            <button type="submit" className="ag-btn ag-btn--accent ag-ct__send" disabled={sending}>
              {sending ? "Sending…" : "Send message"}
              <span className="ag-btn__icon" aria-hidden="true">{sending ? "…" : "↗"}</span>
            </button>

            {status === "success" && <p className="ag-ct__msg is-ok">✓ Thank you! Your message has been sent. We will contact you soon.</p>}
            {status === "error" && (
              <p className="ag-ct__msg is-err">
                Sorry, the message could not be sent. Please try again or{" "}
                <a href={WHATSAPP} target="_blank" rel="noreferrer">message us on WhatsApp</a>.
              </p>
            )}
          </form>
        </div>

        <div className="ag-ct__map">
          <OfficeMap />
        </div>
      </main>
      <Footer />
    </>
  );
}
