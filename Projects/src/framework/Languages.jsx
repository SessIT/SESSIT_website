import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const icon = (name, file = `${name}-original`) => `${DEVICON}/${name}/${file}.svg`;

/* Four plain reasons a business owner should pick SESS. */
const REASONS = [
  {
    title: "AI-first team",
    text: "We use AI in everything we build, so your work gets done faster and costs less.",
    accent: "#8b5cf6",
    demo: (
      <div className="ag-why__demo ag-why__demo--ai">
        <span className="ag-why__bot">AI</span>
        <span className="ag-why__typing"><i /><i /><i /></span>
        <small>Drafting your reply…</small>
      </div>
    ),
    glyph: (
      <>
        <rect x="5" y="8" width="14" height="11" rx="3" />
        <path d="M12 8V5M9 13h.01M15 13h.01M2 13h3M19 13h3" />
        <circle cx="12" cy="4" r="1" />
      </>
    ),
  },
  {
    title: "One team for everything",
    text: "Software, ERP, websites, apps and marketing — all from one place, one point of contact.",
    accent: "#0ea5e9",
    demo: (
      <div className="ag-why__demo ag-why__demo--team">
        {["AI", "ERP", "Web", "App", "SEO"].map((t) => <span key={t}>{t}</span>)}
      </div>
    ),
    glyph: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.2c.6-.2 1.3-.2 2-.2 2.8 0 4 1.8 4 5" />
      </>
    ),
  },
  {
    title: "Fixed monthly price",
    text: "No long contract and no hidden costs. You know exactly what you pay every month.",
    accent: "#22c55e",
    demo: (
      <div className="ag-why__demo ag-why__demo--price">
        <span>₹ Fixed / month</span>
        <small><b>✓</b> No contract <b>✓</b> No hidden cost</small>
      </div>
    ),
    glyph: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2.5" />
        <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" />
      </>
    ),
  },
  {
    title: "Local support in Chennai",
    text: "Meet us in person or message us on WhatsApp — real people who reply quickly.",
    accent: "#f59e0b",
    demo: (
      <a className="ag-why__demo ag-why__demo--chat" href="https://wa.me/917548873688" target="_blank" rel="noreferrer">
        <span className="ag-why__online" />
        Chat with us on WhatsApp
      </a>
    ),
    glyph: (
      <>
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
];

/* A short, quiet strip of the main technologies we use. */
const TECH = [
  { name: "Python", src: icon("python") },
  { name: "React", src: icon("react") },
  { name: "Flutter", src: icon("flutter") },
  { name: "Node.js", src: icon("nodejs") },
  { name: "Java", src: icon("java") },
  { name: "PostgreSQL", src: icon("postgresql") },
  { name: "MySQL", src: icon("mysql") },
  { name: "AWS", src: icon("amazonwebservices") },
  { name: "Docker", src: icon("docker") },
  { name: "Linux", src: icon("linux") },
];

function Logo({ name, src, hidden }) {
  const [broken, setBroken] = useState(false);
  return (
    <li className="ag-why__logo" title={name} aria-hidden={hidden || undefined}>
      <span className="ag-why__tile">
        {broken ? <b>{name[0]}</b> : <img src={src} alt="" loading="lazy" onError={() => setBroken(true)} />}
      </span>
      {name}
    </li>
  );
}

export default function Language() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  // Cards rise in one after another the first time the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Soft light that follows the pointer inside each card.
  const spotlight = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <section ref={ref} className={`ag-why ${shown ? "is-in" : ""}`}>
      <div className="ag-why__aurora" aria-hidden="true"><span /><span /></div>
      <div className="ag-why__inner">
        <header className="ag-why__head">
          <div>
            <p className="ag-eyebrow"><span className="ag-dot" /> Why choose SESS</p>
            <h2 className="ag-why__title">
              A partner you can <span className="ag-grad-text">rely on.</span>
            </h2>
          </div>
          <div className="ag-why__side">
            <p>
              Simple pricing, one friendly team and AI built into everything we do —
              so you can focus on running your business.
            </p>
            <Link to="/contact" className="ag-btn ag-btn--accent">
              Talk to us <span className="ag-btn__icon" aria-hidden="true">↗</span>
            </Link>
          </div>
        </header>

        <div className="ag-why__grid">
          {REASONS.map((r, i) => (
            <article
              key={r.title}
              className="ag-why__card"
              style={{ "--why-accent": r.accent, "--i": i }}
              onPointerMove={spotlight}
            >
              <span className="ag-why__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="ag-why__glyph">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {r.glyph}
                </svg>
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              {r.demo}
            </article>
          ))}
        </div>

        <div className="ag-why__tech">
          <span>Technologies we use</span>
          {/* the list is drawn twice so the row can loop without a gap */}
          <div className="ag-why__marquee">
            <ul>
              {[...TECH, ...TECH].map((t, i) => <Logo key={i} {...t} hidden={i >= TECH.length} />)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
