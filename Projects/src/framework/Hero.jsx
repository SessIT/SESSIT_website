import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import HeroScreens from "./HeroScreens";
import { scrollToId } from "./scrollTo";

// All words share one fixed-width slot, so the headline never shifts.
const WORDS = ["AI Agents", "ERP Software", "Software", "Websites", "Mobile Apps", "Marketing"];

const PROMISES = ["No contract", "Fixed monthly price", "Local support in Chennai"];

const CHIPS = ["AI Agents", "ERP Implementation", "Custom Software", "Bulk SMS & Email"];

// Quick questions for the SESS AI card. Answers only use what SESS promises
// on this site (no prices or dates are invented here).
const QA = [
  {
    q: "Can AI reply to my customers?",
    a: "Yes. Our AI agents answer on WhatsApp and your website 24/7, and pass hot leads to your team.",
  },
  {
    q: "How is ERP priced?",
    a: "A fixed monthly price based on the modules you need. No contract, no hidden cost.",
  },
  {
    q: "Do you build websites & apps?",
    a: "Yes. Websites, Android & iOS apps and custom software, with local support from Chennai.",
  },
];

// SESS services, exactly as the company names them.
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

/* Mini chat: the visitor taps a question, SESS AI "types" and answers. */
function AiChat() {
  const [asked, setAsked] = useState(null); // index into QA
  const [typing, setTyping] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (i) => {
    clearTimeout(timer.current);
    setAsked(i);
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), 1100);
  };

  return (
    <div className="ag-ai">
      <div className="ag-ai__head">
        <span className="ag-ai__avatar" aria-hidden="true">AI</span>
        <div>
          <strong>SESS AI</strong>
          <small><i /> Online · try me</small>
        </div>
      </div>

      <div className="ag-ai__log" aria-live="polite">
        {asked === null ? (
          <p className="ag-ai__bot">Hi! 👋 Tap a question below.</p>
        ) : (
          <>
            <p key={`q${asked}`} className="ag-ai__me">{QA[asked].q}</p>
            {typing ? (
              <p className="ag-ai__bot ag-ai__typing" aria-label="typing"><i /><i /><i /></p>
            ) : (
              <p key={`a${asked}`} className="ag-ai__bot">
                {QA[asked].a}{" "}
                <a href="https://wa.me/917548873688" target="_blank" rel="noreferrer">Continue on WhatsApp →</a>
              </p>
            )}
          </>
        )}
      </div>

      <div className="ag-ai__chips">
        {QA.map((item, i) => (
          <button
            key={item.q}
            type="button"
            className={i === asked ? "is-on" : ""}
            onClick={() => ask(i)}
          >
            {item.q}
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
            We build and deploy AI agents, implement ERP software and develop custom
            software &mdash; along with websites, mobile apps, digital marketing, SEO and
            bulk SMS &amp; email campaigns that help your business grow.
          </p>

          <ul className="ag-chips" aria-label="AI services">
            {CHIPS.map((c) => <li key={c}>{c}</li>)}
          </ul>

          <div className="ag-hero__ctas">
            <Link to="/contact" className="ag-btn ag-btn--accent">
              Start a project <span className="ag-btn__icon" aria-hidden="true">↗</span>
            </Link>
            <button type="button" className="ag-btn ag-btn--ghost" onClick={() => scrollToId("services")}>
              Our services
            </button>
          </div>

          <ul className="ag-hero__trust">
            {PROMISES.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>

        <div className="ag-hero__visual">
          {/* two slow orbits behind the cards, with lights travelling on them */}
          <div className="ag-orbit" aria-hidden="true">
            <span className="ag-orbit__ring ag-orbit__ring--1"><i /></span>
            <span className="ag-orbit__ring ag-orbit__ring--2"><i /><i /></span>
          </div>
          <div className="ag-hero__cards">
            <HeroScreens />
          </div>
          <AiChat />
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
