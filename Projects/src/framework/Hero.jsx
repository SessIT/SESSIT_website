import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import HeroCore3D from "./HeroCore3D";
import { scrollToIdWhenReady } from "./scrollTo";

// All words share one fixed-width slot, so the headline never shifts.
const WORDS = ["AI Agents", "ERP Software", "Software", "Websites", "Mobile Apps", "Marketing"];

const PROMISES = ["No contract", "Fixed monthly price", "Local support in Chennai"];


// Suggestions in the hero "Ask SESS AI" box. Each one opens the real
// chatbot (bottom-right) with that question already asked.
const SUGGEST = [
  { label: "Reply to customers 24/7", q: "Can an AI agent reply to my customers on WhatsApp?" },
  { label: "Billing & stock in one place", q: "Tell me about your ERP for billing and stock" },
  { label: "Get found on Google", q: "How do you help with SEO and marketing?" },
];
// example questions typed out in the empty box
const EXAMPLES = [
  "How is your pricing?",
  "Do you build Android & iOS apps?",
  "Can AI answer my customers on WhatsApp?",
  "Do you give support after launch?",
];

const TICKER = [
  "AI Agents Development & Deployment",
  "ERP Software & Implementation",
  "Software Development",
  "Web Design & Development",
  "Mobile App Development",
  "Digital Marketing & SEO",
  "Bulk SMS & Email Marketing",
];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2800);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="ag-rotate">
      {WORDS.map((w, n) => (
        <span
          key={w}
          className={`ag-rotate__word ${n === i ? "is-active" : ""}`}
          aria-hidden={n !== i}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

/* Hero "Ask SESS AI" box: the visitor types or taps a question and the
   chatbot opens with the answer. */
const askBot = (text) => window.dispatchEvent(new CustomEvent("sess-chat", { detail: { text } }));

function useTypedExample(active) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!active) return;
    let line = 0, pos = 0, del = false, t;
    const tick = () => {
      const full = EXAMPLES[line];
      if (!del) {
        pos++;
        setText(full.slice(0, pos));
        if (pos === full.length) { del = true; t = setTimeout(tick, 1800); return; }
      } else {
        pos--;
        setText(full.slice(0, pos));
        if (pos === 0) { del = false; line = (line + 1) % EXAMPLES.length; }
      }
      t = setTimeout(tick, del ? 22 : 45);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [active]);
  return text;
}

function AskBox() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const example = useTypedExample(!value && !focused);

  const submit = (e) => {
    e.preventDefault();
    const q = value.trim();
    askBot(q || EXAMPLES[0]);
    setValue("");
  };

  return (
    <div className="ag-ai ag-ask">
      <div className="ag-ai__head">
        <span className="ag-ai__avatar" aria-hidden="true">AI</span>
        <div>
          <strong>Ask SESS AI</strong>
          <small><i /> Online · instant answers</small>
        </div>
        <span className="ag-ask__badge">24/7</span>
      </div>

      <p className="ag-ask__title">What does your business need?</p>

      <form className="ag-ask__form" onSubmit={submit}>
        <div className="ag-ask__field">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-label="Ask SESS AI a question"
            maxLength={200}
          />
          {!value && (
            <span className="ag-ask__ghost" aria-hidden="true">
              {focused ? "Type your question…" : example}
              {!focused && <i className="ag-ask__caret" />}
            </span>
          )}
        </div>
        <button type="submit" aria-label="Ask">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </form>

      <div className="ag-ask__chips">
        {SUGGEST.map((s) => (
          <button key={s.label} type="button" onClick={() => askBot(s.q)}>
            {s.label} <span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  /* Mouse spotlight on the dot pattern + gentle card tilt (desktop only). */
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        el.style.setProperty("--tx", `${((x / r.width) - 0.5).toFixed(3)}`);
        el.style.setProperty("--ty", `${((y / r.height) - 0.5).toFixed(3)}`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => { el.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="top" className="ag-hero" ref={heroRef}>
      <div className="ag-hero__aurora" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="ag-hero__dots" aria-hidden="true" />
      <div className="ag-hero__spot" aria-hidden="true" />
      <HeroCore3D />
      {/* 3D floor grid running towards the viewer */}
      <div className="ag-hero__floor" aria-hidden="true"><i /></div>

      <div className="ag-hero__inner">
        <div className="ag-hero__copy">
          <p className="ag-eyebrow ag-hero__eyebrow">
            <span className="ag-dot" /> AI-first IT company &mdash; Chennai
          </p>

          <h1
            className="ag-hero__title"
            aria-label="AI-powered agents, ERP software, custom software, websites, mobile apps and marketing for growing businesses."
          >
            <span className="ag-hero__line">AI-powered</span>
            <span className="ag-hero__line"><RotatingWord /></span>
            <span className="ag-hero__line">for <span className="ag-underline">growing</span> businesses.</span>
          </h1>

          <p className="ag-hero__lead">
            One team for your AI agents, ERP, custom software, websites, mobile apps
            and digital marketing &mdash; based in Chennai.
          </p>


          <div className="ag-hero__ctas">
            <Link to="/contact" className="ag-btn ag-btn--accent">
              Start a project <span className="ag-btn__icon" aria-hidden="true">↗</span>
            </Link>
            <button type="button" className="ag-btn ag-btn--ghost" onClick={() => scrollToIdWhenReady("services")}>
              Our services
            </button>
          </div>

          <ul className="ag-hero__trust">
            {PROMISES.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>

        <div className="ag-hero__visual">
          {/* the 3D AI core (HeroCore3D) is drawn into this space */}
          <div className="ag-hero__stage" aria-hidden="true" />
          <AskBox />
        </div>
      </div>

      <div className="ag-ticker" aria-hidden="true">
        <div className="ag-ticker__track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>{t}<i>✦</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}
