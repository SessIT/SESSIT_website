import { useEffect, useRef, useState } from "react";

/* ─── Data ─────────────────────────────────────────── */
const STEPS = [
  {
    week: "Step 01", phase: "Discovery",
    title: "Requirements\nGathering",
    color: "#38BDF8", bg: "rgba(56,189,248,0.12)", border: "rgba(56,189,248,0.3)", glow: "rgba(56,189,248,0.5)",
    top: 20,
    tags: ["Client Brief", "Scope", "Tech Stack"],
    desc: "Deep-dive consultation to extract every requirement — goals, audience, budget, constraints and success metrics. We document everything before a single line of code.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
        <rect x="9" y="3" width="6" height="4" rx="1"/>
        <path d="M9 12h6M9 16h4"/>
      </svg>
    ),
  },
  {
    week: "Step 02", phase: "Discovery",
    title: "Discovery\nWorkshop",
    color: "#C084FC", bg: "rgba(192,132,252,0.12)", border: "rgba(192,132,252,0.3)", glow: "rgba(192,132,252,0.5)",
    top: 52,
    tags: ["User Stories", "Pain Points", "Vision Map"],
    desc: "Collaborative sessions to align on vision, map user journeys and surface risks before they become blockers. Every stakeholder leaves with clarity.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>
      </svg>
    ),
  },
  {
    week: "Step 03", phase: "Planning",
    title: "Estimation\n& Planning",
    color: "#34D399", bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.3)", glow: "rgba(52,211,153,0.5)",
    top: 58,
    tags: ["Milestones", "Sprints", "Resources"],
    desc: "Full project plan with sprint breakdowns, risk register and a realistic delivery timeline. Every task has an owner and a deadline — nothing left to chance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>
      </svg>
    ),
  },
  {
    week: "Step 04", phase: "Planning",
    title: "Project\nKick-off",
    color: "#FCD34D", bg: "rgba(252,211,77,0.12)", border: "rgba(252,211,77,0.3)", glow: "rgba(252,211,77,0.5)",
    top: 24,
    tags: ["Agreement", "Team Assign", "Kickoff Call"],
    desc: "Agreement signed, dedicated team assembled, communication channels live. Your project enters full active development with complete transparency.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
  },
  {
    week: "Step 05", phase: "Design",
    title: "UI/UX\nDesign I",
    color: "#F472B6", bg: "rgba(244,114,182,0.12)", border: "rgba(244,114,182,0.3)", glow: "rgba(244,114,182,0.5)",
    top: 50,
    tags: ["Wireframes", "Style Guide", "Components"],
    desc: "Low-fi wireframes evolve into a full design system — typography, colour tokens, component library, spacing and interaction patterns defined.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
  },
  {
    week: "Step 06", phase: "Design",
    title: "UI/UX\nDesign II",
    color: "#FB923C", bg: "rgba(251,146,60,0.12)", border: "rgba(251,146,60,0.3)", glow: "rgba(251,146,60,0.5)",
    top: 22,
    tags: ["Prototype", "Revisions", "Sign-off"],
    desc: "Interactive prototype delivered for client review. Iterative feedback rounds until every pixel is approved and the experience is flawless.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M7 8l2 2 4-4"/>
      </svg>
    ),
  },
  {
    week: "Step 07", phase: "Build",
    title: "Web\nDevelopment",
    color: "#38BDF8", bg: "rgba(56,189,248,0.12)", border: "rgba(56,189,248,0.3)", glow: "rgba(56,189,248,0.5)",
    top: 18,
    tags: ["Frontend", "Backend", "APIs"],
    desc: "Full-stack engineering — pixel-perfect frontend, scalable backend architecture, third-party integrations and performance optimisation across all devices.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="12" y1="2" x2="12" y2="22"/>
      </svg>
    ),
  },
  {
    week: "Step 08", phase: "Build",
    title: "QA &\nTesting",
    color: "#C084FC", bg: "rgba(192,132,252,0.12)", border: "rgba(192,132,252,0.3)", glow: "rgba(192,132,252,0.5)",
    top: 50,
    tags: ["Unit Tests", "UAT", "Cross-browser"],
    desc: "Rigorous QA across devices, browsers and edge cases. User acceptance testing with real stakeholders before any production deployment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v11m0 0H5m4 0h10m0-6v4a2 2 0 01-2 2H5"/>
        <path d="M9 17l2 2 4-4"/>
      </svg>
    ),
  },
  {
    week: "Step 09", phase: "Launch",
    title: "Project\nRelease",
    color: "#34D399", bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.3)", glow: "rgba(52,211,153,0.5)",
    top: 36,
    tags: ["Deploy", "Handover", "Support"],
    desc: "Production deployment, full documentation, team training and a dedicated post-launch support window. We stay until you're confident and live.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/>
        <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/>
      </svg>
    ),
  },
];

const PHASES = { Discovery: "#38BDF8", Planning: "#FCD34D", Design: "#F472B6", Build: "#C084FC", Launch: "#34D399" };
const COL_W = 260;
const CARD_W = 210;
const TRACK_W = STEPS.length * COL_W + 120;
const SCROLL_RATE = 1.1; // page pixels scrolled per pixel the roadmap moves

const cardLeft = (i) => i * COL_W + 68;

// fixed positions so the lights look the same on every visit
const SPARKS = [
  { x: 6, d: 0, t: 11, s: 3 }, { x: 14, d: -4, t: 14, s: 2 }, { x: 23, d: -8, t: 12, s: 4 },
  { x: 31, d: -2, t: 15, s: 2 }, { x: 40, d: -6, t: 10, s: 3 }, { x: 48, d: -10, t: 13, s: 2 },
  { x: 57, d: -3, t: 12, s: 3 }, { x: 65, d: -7, t: 16, s: 2 }, { x: 73, d: -1, t: 11, s: 4 },
  { x: 81, d: -9, t: 14, s: 2 }, { x: 89, d: -5, t: 12, s: 3 }, { x: 95, d: -11, t: 15, s: 2 },
];

/* Phones get a simple vertical timeline; wider screens get the pinned,
   sideways-moving roadmap. */
const PHONE = "(max-width: 720px)";

export default function WorkingRoadmap() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const onChange = () => setPhone(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return phone ? <TimelineRoadmap /> : <PinnedRoadmap />;
}

/* Vertical timeline: the line fills as you scroll, steps slide in one by one. */
function TimelineRoadmap() {
  const listRef = useRef(null);
  const fillRef = useRef(null);
  const [seen, setSeen] = useState(() => new Set());
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = [...list.children];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = Number(e.target.dataset.i);
          setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
        });
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    items.forEach((el) => io.observe(el));

    let raf = 0;
    const update = () => {
      raf = 0;
      // line fills up to the middle of the screen
      const r = list.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const f = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${f})`;
      let c = 0;
      items.forEach((el, i) => { if (el.getBoundingClientRect().top < mid) c = i; });
      setCurrent(c);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="ag-rmv">
      <div className="ag-rmv__head">
        <p className="ag-eyebrow"><span className="ag-dot" /> IT services process</p>
        <h2 className="ag-rm__title">Working <span className="ag-grad-text">Roadmap</span></h2>
        <ul className="ag-rm__legend">
          {Object.entries(PHASES).map(([phase, color]) => (
            <li key={phase} className={STEPS[current].phase === phase ? "is-on" : ""} style={{ "--c": color }}>{phase}</li>
          ))}
        </ul>
      </div>

      <div className="ag-rmv__body">
        <span className="ag-rmv__rail" aria-hidden="true"><i ref={fillRef} /></span>
        <ol className="ag-rmv__list" ref={listRef}>
          {STEPS.map((st, i) => (
            <li
              key={st.week}
              data-i={i}
              className={`ag-rmv__item${seen.has(i) ? " is-in" : ""}${i === current ? " is-current" : ""}${i < current ? " is-done" : ""}`}
              style={{ "--c": st.color }}
            >
              <span className="ag-rmv__dot" aria-hidden="true">{st.icon}</span>
              <div className="ag-rmv__card">
                <p className="ag-rmv__meta"><b>{st.week}</b> · {st.phase}</p>
                <h3>{st.title.replace("\n", " ")}</h3>
                <p className="ag-rmv__desc">{st.desc}</p>
                <ul className="ag-rmv__tags">
                  {st.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* The section pins to the screen while the visitor scrolls down;
   that scrolling moves the roadmap from step 01 to step 09. */
function PinnedRoadmap() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const [view, setView] = useState({ frameW: 1100, trackH: 520, winH: 900 });
  const [p, setP] = useState(0);        // 0 → 1 progress through the roadmap
  const [hovered, setHovered] = useState(null);

  // The frame is always full: step 01 starts at the left edge, step 09 ends at the right edge.
  // On narrow screens (one card wide) the current card is kept in the middle instead.
  const narrow = view.frameW < 2 * COL_W;
  const start = narrow ? cardLeft(0) + CARD_W / 2 - view.frameW / 2 : 0;
  const end = narrow
    ? cardLeft(STEPS.length - 1) + CARD_W / 2 - view.frameW / 2
    : Math.max(0, TRACK_W - view.frameW);
  const travel = Math.max(1, end - start);
  const cardY = (i) => (STEPS[i].top / 100) * view.trackH;
  const offset = start + p * travel;
  const active = Math.min(STEPS.length - 1, Math.round(p * (STEPS.length - 1)));

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const frameW = frameRef.current?.clientWidth || 1100;
      const winH = window.innerHeight;
      // leave room for the heading; never smaller than 420 or larger than 560
      const trackH = Math.max(420, Math.min(560, winH - (winH < 760 ? 210 : 260)));
      setView({ frameW, trackH, winH });
    };
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const dist = el.offsetHeight - window.innerHeight;
      const top = -el.getBoundingClientRect().top;
      setP(dist > 0 ? Math.min(1, Math.max(0, top / dist)) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Clicking a card scrolls the page to the point where that card is centred.
  const goTo = (i) => {
    const el = sectionRef.current;
    if (!el || !travel) return;
    const target = i / (STEPS.length - 1);
    const dist = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + target * dist, behavior: "smooth" });
  };

  const connector = (i) => {
    const aX = cardLeft(i) + CARD_W;
    const bX = cardLeft(i + 1);
    const aY = cardY(i);
    const bY = cardY(i + 1);
    const c = Math.min((bX - aX) * 0.55, 90);
    return `M ${aX} ${aY} C ${aX + c} ${aY}, ${bX - c} ${bY}, ${bX} ${bY}`;
  };

  return (
    <section
      ref={sectionRef}
      className="ag-rm"
      style={{ height: view.winH + travel * SCROLL_RATE }}
    >
      <div className="ag-rm__pin">
        <div className="ag-rm__head">
          <p className="ag-eyebrow"><span className="ag-dot" /> IT services process</p>
          <h2 className="ag-rm__title">Working <span className="ag-grad-text">Roadmap</span></h2>
          <ul className="ag-rm__legend">
            {Object.entries(PHASES).map(([phase, color]) => (
              <li key={phase} className={STEPS[active].phase === phase ? "is-on" : ""} style={{ "--c": color }}>{phase}</li>
            ))}
          </ul>
        </div>

        <div className="ag-rm__frame" ref={frameRef}>
          <div className="ag-rm__bar" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>

          <div className="ag-rm__aurora" aria-hidden="true"><span /><span /></div>
          {/* dot field that slides slower than the cards (depth effect) */}
          <div className="ag-rm__field" aria-hidden="true" style={{ backgroundPositionX: `${-offset * 0.35}px` }} />
          {/* large name of the current phase, fading from one to the next */}
          <div className="ag-rm__mark" aria-hidden="true">
            {Object.entries(PHASES).map(([phase, color]) => (
              <span key={phase} className={STEPS[active].phase === phase ? "is-on" : ""} style={{ "--c": color }}>
                {phase}
              </span>
            ))}
          </div>
          {/* small lights slowly rising, like ideas moving through the process */}
          <div className="ag-rm__sparks" aria-hidden="true">
            {SPARKS.map((k, i) => (
              <i key={i} style={{ left: `${k.x}%`, animationDelay: `${k.d}s`, animationDuration: `${k.t}s`, "--s": `${k.s}px` }} />
            ))}
          </div>
          <div className="ag-rm__track" style={{ height: view.trackH }}>
            <div
              className="ag-rm__canvas"
              style={{ width: TRACK_W, height: view.trackH, transform: `translate3d(${-offset}px,0,0)` }}
            >
              {STEPS.map((s, i) => (
                <span key={i} className={`ag-rm__week ${i === active ? "is-on" : ""}`} style={{ left: cardLeft(i) }}>
                  {s.week}
                </span>
              ))}

              {/* each connector draws in once the roadmap has passed it */}
              <svg className="ag-rm__lines" width={TRACK_W} height={view.trackH} aria-hidden="true">
                {STEPS.slice(0, -1).map((s, i) => {
                  const d = connector(i);
                  return (
                    <g key={i}>
                      <path d={d} className="ag-rm__ghost" />
                      <path d={d} pathLength="1" className={`ag-rm__line ${i < active ? "is-done" : ""}`} style={{ stroke: s.color }} />
                      {i === active && (
                        <>
                          {/* the path ahead pulses gently, a light travels along it */}
                          <path d={d} className="ag-rm__ahead" style={{ stroke: s.color }} />
                          <circle r="4" className="ag-rm__runner" style={{ fill: s.color }}>
                            <animateMotion dur="2.6s" repeatCount="indefinite" path={d} />
                          </circle>
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              {STEPS.map((s, i) => {
                const open = hovered === i || (hovered === null && i === active);
                return (
                  <div
                    key={i}
                    className={`ag-rm__card ${i === active ? "is-active" : ""} ${open ? "is-open" : ""}`}
                    style={{ left: cardLeft(i), top: `${s.top}%`, width: CARD_W, "--c": s.color }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => goTo(i)}
                  >
                    {/* icon and heading share one row; the connector meets this row */}
                    <div className="ag-rm__top">
                      <span className="ag-rm__icon">{s.icon}</span>
                      <div>
                        <p className="ag-rm__phase">{s.phase}</p>
                        <h3>{s.title}</h3>
                      </div>
                    </div>
                    <div className="ag-rm__more">
                      <div><p>{s.desc}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="ag-rm__controls" aria-hidden="true">
            <span><b>{String(active + 1).padStart(2, "0")}</b> / {String(STEPS.length).padStart(2, "0")}</span>
            <span className="ag-rm__hint">{p < 1 ? "Scroll ↓" : "Done ✓"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
