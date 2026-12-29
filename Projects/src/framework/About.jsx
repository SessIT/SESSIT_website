import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// Visitor picks a business problem; the card shows how SESS solves it.
// (The full service list lives in the Services section below.)
const PROBLEMS = [
  {
    ask: "Too many customer enquiries",
    service: "AI Agents",
    icon: <path d="M12 8V4H8M4 12h16v8H4zM9 16h.01M15 16h.01M2 14v4m20-4v4" />,
    how: "An AI agent answers WhatsApp and website chats 24/7, books appointments and passes hot leads to your team.",
    win: "Replies in seconds, day and night",
    color: "#8b5cf6",
  },
  {
    ask: "Billing & stock are scattered",
    service: "ERP Software",
    icon: <path d="M3 3v18h18M7 15l4-4 3 3 5-6" />,
    how: "One ERP for sales, purchase, stock, GST billing and reports, set up and trained by our team.",
    win: "The whole business on one dashboard",
    color: "#0ea5e9",
  },
  {
    ask: "Work still runs on Excel & paper",
    service: "Custom Software",
    icon: <path d="m8 9-4 3 4 3m8-6 4 3-4 3M14 5l-4 14" />,
    how: "Software built around the way you already work, so data is entered once and reports make themselves.",
    win: "Hours of manual work saved every week",
    color: "#6366f1",
  },
  {
    ask: "Customers can't find us online",
    service: "Website + SEO",
    icon: <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3M8 11h6m-3-3v6" />,
    how: "A fast, mobile-friendly website, tuned for Google so you show up when people nearby search.",
    win: "Found when customers are searching",
    color: "#22c55e",
  },
  {
    ask: "Need more leads & repeat sales",
    service: "Marketing, SMS & Email",
    icon: <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1Zm13-3a5 5 0 0 1 0 8" />,
    how: "Ads, social media and bulk SMS & email campaigns that bring new customers and bring old ones back.",
    win: "A steady flow of enquiries",
    color: "#ec4899",
  },
  {
    ask: "We want our own app",
    service: "Mobile Apps",
    icon: <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm4 17h2" />,
    how: "Android and iOS apps for your customers or staff, designed, built and published to the stores.",
    win: "Your business in every pocket",
    color: "#0284c7",
  },
];

const PROBLEM_MS = 5000;

export default function HeroSection() {
  const [pick, setPick] = useState(0);
  const [chosen, setChosen] = useState(false); // stops the auto tour once the visitor picks
  const leftRef = useRef(null);

  // Problems take a slow tour on their own until the visitor picks one;
  // after that the answer stays put so it can be read calmly.
  useEffect(() => {
    if (chosen) return;
    const id = setTimeout(() => setPick((p) => (p + 1) % PROBLEMS.length), PROBLEM_MS);
    return () => clearTimeout(id);
  }, [pick, chosen]);
  const answerRef = useRef(null);
  const choose = (i) => {
    setPick(i);
    setChosen(true);
    // on phones the answer sits below the list, so bring it into view
    if (window.matchMedia("(max-width: 900px)").matches) {
      setTimeout(() => answerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
    }
  };

  // Soft light that follows the mouse over the gradient card
  const onMove = (e) => {
    const el = leftRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--cx", `${e.clientX - r.left}px`);
    el.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };

  return (
    <section className="ag-need">
      <div className="ag-need__inner">
        {/* LEFT CARD */}
        <div className="ag-need__main" ref={leftRef} onPointerMove={onMove}>
          <div className="ag-need__shine" aria-hidden="true" />
          <span className="ag-need__ring" aria-hidden="true" />

          <header className="ag-need__head">
            <p className="ag-need__kicker">Let&rsquo;s build something</p>
            <h2 className="ag-need__title">What do you need today?</h2>
            <p className="ag-need__sub">Choose the problem your business faces. We&rsquo;ll show you the right solution.</p>
          </header>

          <div className="ag-need__steps">
            {/* step 1: the visitor's problem */}
            <div className="ag-need__step">
              <p className="ag-need__step-label"><b>1</b> Your challenge</p>
              <div className="ag-need__asks" role="tablist" aria-label="Business challenges">
                {PROBLEMS.map((pr, i) => (
                  <button
                    key={pr.ask}
                    type="button"
                    role="tab"
                    id={`need-tab-${i}`}
                    aria-controls="need-answer"
                    aria-selected={i === pick}
                    className={`ag-need__ask ${i === pick ? "is-active" : ""}`}
                    onClick={() => choose(i)}
                  >
                    <span className="ag-need__radio" aria-hidden="true" />
                    {pr.ask}
                    <span className="ag-need__go" aria-hidden="true">→</span>
                    {i === pick && !chosen && (
                      <i key={pick} className="ag-need__ask-timer" style={{ animationDuration: `${PROBLEM_MS}ms` }} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* step 2: how SESS solves it */}
            <div className="ag-need__step">
              <p className="ag-need__step-label"><b>2</b> Our solution</p>
              <div className="ag-need__answer" id="need-answer" role="tabpanel" aria-labelledby={`need-tab-${pick}`} aria-live="polite" ref={answerRef}>
                <div className="ag-need__fixes">
                  {PROBLEMS.map((pr, i) => (
                    <div
                      key={pr.ask}
                      className={`ag-need__fix ${i === pick ? "is-active" : ""}`}
                      aria-hidden={i !== pick}
                      style={{ "--c": pr.color }}
                    >
                      <div className="ag-need__fix-top">
                        <span className="ag-need__fix-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{pr.icon}</svg>
                        </span>
                        <h3>{pr.service}</h3>
                      </div>
                      <p className="ag-need__fix-how">{pr.how}</p>
                      <p className="ag-need__fix-win"><span aria-hidden="true">✓</span>{pr.win}</p>
                    </div>
                  ))}
                </div>
                <div className="ag-need__ctas">
                  <Link to="/contact" className="ag-need__btn">
                    Get started <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    className="ag-need__chat"
                    href="https://wa.me/917548873688"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat with us on WhatsApp"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
