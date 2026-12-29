import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

/* SESS assistant: a simple FAQ chatbot (no server, no database).
   Answers only use facts already on this site. When a visitor wants to talk
   to the team, it collects name, phone and the service needed, then sends the
   lead by email (EmailJS, same template as the Contact page) and offers a
   ready-made WhatsApp message. */

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const WA_NUMBER = "917548873688";

const SERVICES = [
  "AI Agents",
  "ERP Software",
  "Custom Software",
  "Website",
  "Mobile App",
  "Digital Marketing & SEO",
  "Bulk SMS & Email",
  "Not sure yet",
];

// topic → answer. `keys` are words that trigger it when the visitor types.
const TOPICS = {
  services: {
    label: "Our services",
    keys: ["service", "offer", "what do you do", "provide"],
    answer:
      "We offer 7 services:\n• AI Agents\n• ERP Software & Implementation\n• Custom Software\n• Web Design & Development\n• Android & iOS Apps\n• Digital Marketing & SEO\n• Bulk SMS & Email campaigns",
  },
  pricing: {
    label: "Pricing",
    keys: ["price", "pricing", "cost", "rate", "charge", "fee", "budget", "how much"],
    answer:
      "You pay a fixed monthly price for the work agreed in your plan. No long contract and no hidden cost. The exact price depends on what you need, so our team shares it after a short talk.",
  },
  ai: {
    label: "AI Agents",
    keys: ["ai", "agent", "bot", "automation", "24/7"],
    answer:
      "Our AI agents reply to your customers on WhatsApp and your website 24/7, answer common questions and pass interested leads to your team.",
  },
  erp: {
    label: "ERP",
    keys: ["erp", "billing", "stock", "inventory", "gst", "invoice", "purchase"],
    answer:
      "One ERP for sales, purchase, stock, GST billing and reports. Our team sets it up and trains your staff.",
  },
  web: {
    label: "Website & Apps",
    keys: ["website", "web", "site", "app", "android", "ios", "software", "mobile"],
    answer:
      "We build websites, Android & iOS apps and custom software, with local support from our team in Chennai.",
  },
  marketing: {
    label: "Marketing",
    keys: ["marketing", "seo", "google", "sms", "email", "campaign", "leads", "social"],
    answer:
      "We run digital marketing & SEO to help customers find you on Google, plus bulk SMS & email campaigns for offers and updates.",
  },
  time: {
    label: "Project time",
    keys: ["time", "how long", "duration", "days", "weeks", "deadline", "when"],
    answer:
      "It depends on the size of the work. Before we start, you get a clear plan with the scope and dates.",
  },
  support: {
    label: "Support",
    keys: ["support", "help", "maintenance", "after", "service after"],
    answer: "Yes. Our team in Chennai stays with you after launch for fixes, changes and help.",
  },
  contact: {
    label: "Contact & address",
    keys: ["contact", "phone", "call", "number", "address", "office", "location", "where", "mail"],
    answer:
      "📞 +91 75488 73688\n✉️ itteam@sess.co.in\n📍 NO 2/298, ANE Garden, Perumal Koil St, Srinivasapuram, Iyyappanthangal, Chennai – 600056",
  },
};

const MENU = ["services", "pricing", "ai", "erp", "web", "support"];
const TALK = "Talk to our team";

const findTopic = (text) => {
  const t = text.toLowerCase();
  let best = null;
  let bestLen = 0;
  for (const [id, topic] of Object.entries(TOPICS)) {
    for (const k of topic.keys) {
      // whole words only ("ai" must not match "email"); the longest match wins
      const re = new RegExp(`(^|[^a-z0-9])${k.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}($|[^a-z0-9])`);
      if (k.length > bestLen && re.test(t)) { best = id; bestLen = k.length; }
    }
  }
  return best;
};

const wantsTeam = (text) => /(talk|call me|contact me|quote|team|human|person|expert|demo|meet)/i.test(text);

let uid = 0;
const bot = (text, extra = {}) => ({ id: ++uid, from: "bot", text, ...extra });
const me = (text) => ({ id: ++uid, from: "me", text });

const GREETING = [
  bot("Hi! 👋 I'm the SESS assistant."),
  bot("Ask me about our services, pricing or support. Or tap a topic below."),
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState(GREETING);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  // lead form: null | "name" | "phone" | "service" | "sending" | "done"
  const [step, setStep] = useState(null);
  const [lead, setLead] = useState({ name: "", phone: "", service: "" });
  const [nudge, setNudge] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const timers = useRef([]);

  // small "Need help?" bubble once, a few seconds after the page opens
  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 6000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // keep the newest message in view
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, step]);

  useEffect(() => {
    if (open) {
      setNudge(false);
      setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 300);
    }
  }, [open]);

  // close with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // show "typing…" briefly, then the bot's messages
  const reply = (...messages) => {
    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, ...messages]);
    }, 650);
    timers.current.push(t);
  };

  const startLead = () => {
    setStep("name");
    reply(bot("Great! Our team will contact you. What's your name?"));
  };

  const answerTopic = (id) => {
    reply(bot(TOPICS[id].answer), bot("Anything else? You can also talk to our team.", { chips: true }));
  };

  const pick = (id) => {
    if (step && step !== "done") return;
    if (id === TALK) {
      setMsgs((m) => [...m, me(TALK)]);
      startLead();
      return;
    }
    setMsgs((m) => [...m, me(TOPICS[id].label)]);
    answerTopic(id);
  };

  const sendLead = async (data) => {
    setStep("sending");
    let emailed = false;
    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) throw new Error("EmailJS keys missing");
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: data.name,
          email: "Not given (website chatbot)",
          role: data.service,
          phone: data.phone,
          purpose: "Website chatbot",
          contactMethod: "Phone / WhatsApp",
          subject: `Chatbot enquiry: ${data.service}`,
          message: `${data.name} asked about ${data.service} through the website chatbot. Phone: ${data.phone}`,
        },
        PUBLIC_KEY
      );
      emailed = true;
    } catch (err) {
      console.error("Chatbot EmailJS error:", err);
    }
    setStep("done");
    reply(
      emailed
        ? bot(`Thank you, ${data.name}! ✅ Our team will call you soon on ${data.phone}.`)
        : bot("Sorry, I couldn't send that automatically. Please send it to us on WhatsApp instead."),
      bot("Want a faster reply? Continue on WhatsApp.", { whatsapp: true })
    );
  };

  const submit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || step === "sending" || step === "service") return;
    setInput("");
    setMsgs((m) => [...m, me(text)]);

    if (step === "name") {
      if (text.length < 2) return reply(bot("Please type your name."));
      setLead((l) => ({ ...l, name: text }));
      setStep("phone");
      return reply(bot(`Nice to meet you, ${text}! What's your phone number?`));
    }
    if (step === "phone") {
      const digits = text.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13) {
        return reply(bot("That doesn't look like a phone number. Please type a 10-digit number."));
      }
      setLead((l) => ({ ...l, phone: text }));
      setStep("service");
      return reply(bot("Which service do you need?", { services: true }));
    }

    answerFree(text);
  };

  // a typed question (outside the lead form)
  const answerFree = (text) => {
    if (wantsTeam(text)) return startLead();
    const id = findTopic(text);
    if (id) return answerTopic(id);
    reply(
      bot("I'm not sure about that one. Our team can help you better."),
      bot("Pick a topic, or talk to our team.", { chips: true })
    );
  };

  // Other parts of the page (the hero "Ask SESS AI" box) open the chat with a
  // question: window.dispatchEvent(new CustomEvent("sess-chat", { detail: { text } }))
  const askRef = useRef(null);
  askRef.current = (text) => {
    setOpen(true);
    if (!text) return;
    // a question from outside starts fresh, even if a lead form was half done
    setStep(null);
    setLead({ name: "", phone: "", service: "" });
    setMsgs([...GREETING.slice(0, 1), me(text)]);
    answerFree(text);
  };
  useEffect(() => {
    const onAsk = (e) => askRef.current(e.detail?.text?.trim());
    window.addEventListener("sess-chat", onAsk);
    return () => window.removeEventListener("sess-chat", onAsk);
  }, []);

  const chooseService = (s) => {
    if (step !== "service") return;
    setMsgs((m) => [...m, me(s)]);
    const data = { ...lead, service: s };
    setLead(data);
    sendLead(data);
  };

  const restart = () => {
    setStep(null);
    setLead({ name: "", phone: "", service: "" });
    setMsgs(GREETING);
  };

  const waText = encodeURIComponent(
    lead.name
      ? `Hi SESS, I'm ${lead.name}. I need help with ${lead.service || "a project"}. My number: ${lead.phone}.`
      : "Hi SESS, I'd like to know more about your services."
  );
  const placeholder =
    step === "name" ? "Your name" :
    step === "phone" ? "Your phone number" :
    step === "service" ? "Choose a service above" :
    "Type your question…";
  const last = msgs[msgs.length - 1];

  return (
    <div className={`ag-bot${open ? " is-open" : ""}`}>
      <section className="ag-bot__panel" role="dialog" aria-label="SESS assistant" aria-hidden={!open} inert={!open}>
        <header className="ag-bot__head">
          <span className="ag-bot__avatar" aria-hidden="true">AI</span>
          <div>
            <strong>SESS Assistant</strong>
            <small><i /> Online · replies instantly</small>
          </div>
          <button type="button" className="ag-bot__icon-btn" onClick={restart} aria-label="Start over" title="Start over">↺</button>
          <button type="button" className="ag-bot__icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
        </header>

        <div className="ag-bot__log" ref={logRef} aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className={`ag-bot__row ag-bot__row--${m.from}`}>
              <p className={`ag-bot__msg ag-bot__msg--${m.from}`}>{m.text}</p>
              {m.whatsapp && (
                <a className="ag-bot__wa" href={`https://wa.me/${WA_NUMBER}?text=${waText}`} target="_blank" rel="noreferrer">
                  Continue on WhatsApp →
                </a>
              )}
            </div>
          ))}
          {typing && (
            <div className="ag-bot__row ag-bot__row--bot">
              <p className="ag-bot__msg ag-bot__msg--bot ag-bot__typing" aria-label="typing"><i /><i /><i /></p>
            </div>
          )}

          {/* quick replies under the latest bot message */}
          {!typing && step === "service" && last?.services && (
            <div className="ag-bot__chips">
              {SERVICES.map((s) => <button key={s} type="button" onClick={() => chooseService(s)}>{s}</button>)}
            </div>
          )}
          {!typing && (!step || step === "done") && (msgs === GREETING || last?.chips || last?.whatsapp) && (
            <div className="ag-bot__chips">
              {MENU.map((id) => <button key={id} type="button" onClick={() => pick(id)}>{TOPICS[id].label}</button>)}
              <button type="button" className="is-main" onClick={() => pick(TALK)}>{TALK} →</button>
            </div>
          )}
          {step === "sending" && <p className="ag-bot__status">Sending…</p>}
        </div>

        <form className="ag-bot__form" onSubmit={submit}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            disabled={step === "service" || step === "sending"}
            inputMode={step === "phone" ? "tel" : "text"}
            autoComplete={step === "name" ? "name" : step === "phone" ? "tel" : "off"}
            aria-label={placeholder}
            maxLength={300}
          />
          <button type="submit" aria-label="Send" disabled={!input.trim()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </form>
      </section>

      {nudge && !open && (
        <div className="ag-bot__nudge">
          <button type="button" onClick={() => setOpen(true)}>Need help? Ask me 👋</button>
          <button type="button" className="ag-bot__nudge-x" aria-label="Dismiss" onClick={() => setNudge(false)}>✕</button>
        </div>
      )}

      <button
        type="button"
        className="ag-bot__launcher"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat with SESS assistant"}
        aria-expanded={open}
      >
        <svg className="ag-bot__ic-chat" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12Z" />
          <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth="2.6" />
        </svg>
        <svg className="ag-bot__ic-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}
