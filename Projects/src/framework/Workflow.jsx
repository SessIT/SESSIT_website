import { useRef, useState, useEffect, useCallback } from "react";

/* ─── Data ─────────────────────────────────────────── */
const STEPS = [
  {
    week: "Step 01", phase: "Discovery",
    title: "Requirements\nGathering",
    color: "#38BDF8", bg: "rgba(56,189,248,0.12)", border: "rgba(56,189,248,0.3)", glow: "rgba(56,189,248,0.5)",
    top: 28,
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
    top: 56,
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
    top: 68,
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
    top: 36,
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
    top: 60,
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
    top: 30,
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
    top: 22,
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
    top: 55,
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
    top: 42,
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
const CARD_W = 172;          // default card width
const CARD_W_HOVERED = 216;  // expanded card width
const TRACK_W = STEPS.length * COL_W + 120;
const TRACK_HEIGHT = 540;

/* ── helpers ── */
function cardLeft(i) { return i * COL_W + 68; }
function cardTopPx(i) { return (STEPS[i].top / 100) * TRACK_HEIGHT; }

/* Compute connector path between two adjacent cards.
   From the right-centre of card A to the left-centre of card B.
   Uses a cubic bezier so the line curves gracefully. */
function connectorPath(iA, iB, cardW) {
  const aX = cardLeft(iA) + cardW;           // right edge of card A
  const bX = cardLeft(iB);                    // left edge of card B

  // Vertical centre of each card (approximate: card base top + ~60px for default card half-height)
  const aY = cardTopPx(iA);
  const bY = cardTopPx(iB);

  const dx = bX - aX;
  const cpOffset = Math.min(dx * 0.5, 80);   // bezier handle length

  return `M ${aX} ${aY} C ${aX + cpOffset} ${aY}, ${bX - cpOffset} ${bY}, ${bX} ${bY}`;
}

/* ─── Component ─────────────────────────────────────── */
export default function WorkingRoadmap() {
  const scrollRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [progress, setProgress] = useState(0);

  const activeStep = Math.floor(progress * (STEPS.length - 1));

  /* wheel → horizontal scroll */
  const onWheel = useCallback((e) => {
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: el.scrollLeft + e.deltaY * 0.7, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("wheel", onWheel, { passive: false });
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    el.addEventListener("scroll", onScroll);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
    };
  }, [onWheel]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap');
        .font-inter { font-family:'Inter',sans-serif; }
        .font-syne  { font-family:'Syne',sans-serif; }
        .font-mono2 { font-family:'DM Mono',monospace; }

        @keyframes meshShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .bg-animated { background-size: 400% 400%; animation: meshShift 14s ease infinite; }

        @keyframes b1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(60px,80px) scale(1.18)} }
        @keyframes b2 { 0%,100%{transform:translate(0,0) scale(1.1)} 50%{transform:translate(-70px,50px) scale(0.88)} }
        @keyframes b3 { 0%,100%{transform:translate(0,0) scale(0.95)} 50%{transform:translate(-40px,-70px) scale(1.12)} }
        @keyframes b4 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(60px,-50px) scale(1.2)} }
        .blob-1 { animation: b1 10s ease-in-out infinite; }
        .blob-2 { animation: b2 13s ease-in-out infinite; }
        .blob-3 { animation: b3 11s ease-in-out infinite; }
        .blob-4 { animation: b4 9s ease-in-out infinite; }

        @keyframes floatCard {
          0%,100%{ transform:translateY(0px); }
          50%    { transform:translateY(-8px); }
        }
        .roadmap-card { animation: floatCard 5s ease-in-out infinite; }

        /* card expand */
        .card-expand {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease;
          opacity: 0;
        }
        .card-expand.open { grid-template-rows: 1fr; opacity: 1; }
        .card-expand > div { overflow: hidden; }

        .rm-card {
          transition: transform 0.38s cubic-bezier(0.34,1.45,0.64,1),
                      border-color 0.3s ease,
                      background 0.3s ease,
                      box-shadow 0.35s ease,
                      width 0.38s cubic-bezier(0.34,1.45,0.64,1);
        }
        .rm-card:hover { transform: translateY(-8px) scale(1.03); }

        .grad-text {
          background: linear-gradient(188deg, #a15c5f 0%, #5aff48a1 45%, #f8d038 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }

        /* ── connector SVG ── */
        .connector-svg {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          pointer-events: none;
          z-index: 5;
          overflow: visible;
        }

        @keyframes dashFlow {
          to { stroke-dashoffset: -40; }
        }
        .conn-active {
          animation: dashFlow 1.2s linear infinite;
        }

        /* connector dot pulse */
        @keyframes dotPulse {
          0%,100% { r: 4; opacity: 0.9; }
          50%      { r: 6; opacity: 0.5; }
        }
        .conn-dot-pulse { animation: dotPulse 2s ease-in-out infinite; }
      `}</style>

      <section
        className="relative flex flex-col items-center justify-center min-h-screen px-5 py-16 overflow-hidden bg-animated"
        style={{
          background: `linear-gradient(180deg,#27d3f5 0%,#4f7cff 18%,#6f5cff 38%,#8b5cf6 55%,#6f5cff 72%,#4f7cff 88%,#27d3f5 100%)`
        }}
      >
        {/* ── Animated blobs ── */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="blob-1 absolute -top-40 -left-32 w-[580px] h-[580px] rounded-full bg-violet-700/50 blur-[100px]" />
          <div className="blob-2 absolute -top-10 -right-28 w-[480px] h-[480px] rounded-full bg-sky-500/45 blur-[90px]" />
          <div className="blob-3 absolute bottom-0 left-1/3 w-[440px] h-[440px] rounded-full bg-pink-600/45 blur-[95px]" />
          <div className="blob-4 absolute bottom-10 right-1/4 w-[360px] h-[360px] rounded-full bg-amber-500/35 blur-[85px]" />
        </div>

        {/* ── Dot grid ── */}
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          aria-hidden="true"
          style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "26px 26px" }}
        />

        {/* ── Header ── */}
        <div className="relative z-10 flex flex-col items-center mb-8">
          <p className="font-mono2 text-[11px] tracking-[0.22em] uppercase text-black mb-3 flex items-center gap-3">
            <span className="block w-8 h-px bg-black" />
            IT Services Process
            <span className="block w-8 h-px bg-black/75" />
          </p>
          <h1 className="mb-2 text-5xl font-extrabold leading-tight tracking-tight text-center text-white md:text-6xl">
            Working <em className="not-italic grad-text">Roadmap</em>
          </h1>
        </div>

        {/* ── Phase legend ── */}
        <div className="relative z-10 flex flex-wrap justify-center gap-4 mb-7">
          {Object.entries(PHASES).map(([phase, color]) => (
            <div key={phase} className="flex items-center gap-2 font-mono2 text-[10px] tracking-widest text-white/40 uppercase">
              <span className="flex-shrink-0 w-2 h-2 rounded-full" style={{ background: color }} />
              {phase}
            </div>
          ))}
        </div>

        {/* ── Roadmap frame ── */}
        <div
          className="relative z-10 w-full max-w-5xl overflow-hidden border rounded-3xl border-white/10"
          style={{
            background: "rgba(6,6,26,0.55)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* GRID BACKGROUND */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.05) 3px, transparent 3px),
                linear-gradient(90deg, rgba(255,255,255,0.05) 3px, transparent 3px)
              `,
              backgroundSize: "60px 60px",
              opacity: 0.3,
            }}
          />

          {/* CENTER GLOW */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, rgba(96,220,239,.15) 0%, rgba(96,220,239,.08) 30%, transparent 70%)`
            }}
          />

          {/* scroll area */}
          <div
            ref={scrollRef}
            className="no-scrollbar overflow-x-auto overflow-y-hidden relative"
            style={{ height: TRACK_HEIGHT }}
          >
            <div className="relative h-full" style={{ minWidth: TRACK_W }}>

              {/* ── Week labels ── */}
              {STEPS.map((s, i) => (
                <span
                  key={i}
                  className="absolute top-5 font-mono2 text-[10px] tracking-widest text-white whitespace-nowrap"
                  style={{ left: i * COL_W + 62 }}
                >
                  {s.week}
                </span>
              ))}

              {/* ── Progress bar ── */}
              <div
                className="absolute top-0 z-0"
                style={{
                  width: `${progress * TRACK_W}px`,
                  height: "3px",
                  background: "linear-gradient(90deg,#38BDF8,#60dcef,#ffffff)",
                  boxShadow: "0 0 30px rgba(96,220,239,.9)",
                  borderRadius: "999px",
                  transition: "width .4s ease",
                }}
              />

              {/* ══════════════════════════════════════
                  CONNECTOR SVG LAYER
                  Renders cubic-bezier paths between
                  every pair of adjacent cards.
              ══════════════════════════════════════ */}
              <svg
                className="connector-svg"
                style={{ minWidth: TRACK_W, height: TRACK_HEIGHT }}
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Arrow marker for connector ends */}
                  <marker
                    id="conn-arrow"
                    viewBox="0 0 10 10"
                    refX="7" refY="5"
                    markerWidth="5" markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M2 2L8 5L2 8" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </marker>

                  {/* Per-step colored arrow markers */}
                  {STEPS.map((s, i) => (
                    <marker
                      key={i}
                      id={`arr-${i}`}
                      viewBox="0 0 10 10"
                      refX="7" refY="5"
                      markerWidth="5" markerHeight="5"
                      orient="auto-start-reverse"
                    >
                      <path d="M2 2L8 5L2 8" fill="none" stroke={s.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </marker>
                  ))}
                </defs>

                {STEPS.slice(0, -1).map((sA, i) => {
                  const sB = STEPS[i + 1];
                  const isActive = activeStep > i;
                  const isNext = activeStep === i;
                  const isHovA = hovered === i;
                  const isHovB = hovered === i + 1;
                  const isHighlighted = isHovA || isHovB;

                  // Card centre Y values (vertical midpoint of each card)
                  const aCardLeft = cardLeft(i);
                  const bCardLeft = cardLeft(i + 1);
                  const aCardTopCenter = cardTopPx(i);
                  const bCardTopCenter = cardTopPx(i + 1);

                  // Exit point: right-centre of card A
                  const aX = aCardLeft + CARD_W;
                  const aY = aCardTopCenter;

                  // Entry point: left-centre of card B
                  const bX = bCardLeft;
                  const bY = bCardTopCenter;

                  const dx = bX - aX;
                  const cpOffset = Math.min(dx * 0.52, 90);

                  const pathD = `M ${aX} ${aY} C ${aX + cpOffset} ${aY}, ${bX - cpOffset} ${bY}, ${bX} ${bY}`;

                  // Colour: use sA's colour for the connector
                  const strokeColor = isActive
                    ? sA.color
                    : isHighlighted
                    ? `${sA.color}99`
                    : "rgba(255,255,255,0.15)";

                  const strokeW = isActive ? 2 : isHighlighted ? 1.5 : 1;

                  return (
                    <g key={i}>
                      {/* Ghost / base track */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke="rgba(255,255,255,0.07)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                      {/* Active / coloured connector */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={strokeW}
                        strokeLinecap="round"
                        strokeDasharray={isNext ? "8 6" : isActive ? "none" : "4 6"}
                        className={isNext ? "conn-active" : ""}
                        markerEnd={isActive ? `url(#arr-${i})` : "url(#conn-arrow)"}
                        style={{
                          transition: "stroke 0.4s ease, stroke-width 0.3s ease",
                          filter: isActive ? `drop-shadow(0 0 4px ${sA.glow})` : "none",
                        }}
                      />

                      {/* Dot at the exit point of each card */}
                      <circle
                        cx={aX}
                        cy={aY}
                        r={isActive ? 4 : 3}
                        fill={isActive ? sA.color : "rgba(255,255,255,0.25)"}
                        className={isNext ? "conn-dot-pulse" : ""}
                        style={{
                          transition: "fill 0.4s ease, r 0.3s ease",
                          filter: isActive ? `drop-shadow(0 0 5px ${sA.glow})` : "none",
                        }}
                      />

                      {/* Dot at the entry point of each card */}
                      {i === STEPS.length - 2 && (
                        <circle
                          cx={bX}
                          cy={bY}
                          r={isActive ? 4 : 3}
                          fill={isActive ? sB.color : "rgba(255,255,255,0.25)"}
                          style={{ transition: "fill 0.4s ease" }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
              {/* ══════════════════════════════════════ */}

              {/* ── Step cards ── */}
              {STEPS.map((s, i) => (
                <div
                  key={i}
                  className="absolute z-10"
                  style={{ left: cardLeft(i), top: `${s.top}%`, transform: "translateY(-50%)" }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div
                    className="rm-card roadmap-card relative rounded-[18px] overflow-hidden cursor-pointer"
                    style={{
                      width: hovered === i ? CARD_W_HOVERED : CARD_W,
                      padding: "14px 15px",
                      background: hovered === i ? s.bg : "rgba(255,255,255,0.05)",
                      border:
                        activeStep === i
                          ? `2px solid ${s.color}`
                          : `1px solid ${hovered === i ? s.border : "rgba(255,255,255,0.1)"}`,
                      boxShadow:
                        activeStep === i
                          ? `0 0 35px ${s.glow}`
                          : hovered === i
                          ? `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${s.glow}`
                          : "none",
                      backdropFilter: "blur(20px)",
                    }}
                  >
                    {/* glass sheen */}
                    <div className="absolute inset-0 rounded-[18px] pointer-events-none"
                      style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 55%)" }} />

                    {/* top accent bar */}
                    <div className="absolute top-0 left-4 right-4 h-[2px] rounded-b-sm"
                      style={{
                        background: `linear-gradient(90deg, ${s.color}, transparent)`,
                        opacity: hovered === i ? 1 : 0.5,
                        boxShadow: hovered === i ? `0 0 12px 2px ${s.glow}` : "none",
                      }} />

                    {/* glow blob */}
                    {hovered === i && (
                      <div className="absolute rounded-full pointer-events-none -inset-8 -z-10 blur-3xl opacity-20"
                        style={{ background: s.glow }} />
                    )}

                    {/* ── Left edge connector port indicator ── */}
                    {i > 0 && (
                      <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[6px] w-3 h-3 rounded-full border-2"
                        style={{
                          borderColor: s.color,
                          background: activeStep >= i ? s.color : "rgba(6,6,26,0.8)",
                          boxShadow: activeStep >= i ? `0 0 8px ${s.glow}` : "none",
                          transition: "background 0.4s ease, box-shadow 0.4s ease",
                          zIndex: 20,
                        }}
                      />
                    )}

                    {/* ── Right edge connector port indicator ── */}
                    {i < STEPS.length - 1 && (
                      <div
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[6px] w-3 h-3 rounded-full border-2"
                        style={{
                          borderColor: s.color,
                          background: activeStep > i ? s.color : "rgba(6,6,26,0.8)",
                          boxShadow: activeStep > i ? `0 0 8px ${s.glow}` : "none",
                          transition: "background 0.4s ease, box-shadow 0.4s ease",
                          zIndex: 20,
                        }}
                      />
                    )}

                    {/* icon */}
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 flex-shrink-0"
                      style={{
                        background: s.bg,
                        border: `1px solid ${s.border}`,
                        color: s.color,
                        boxShadow:
                          activeStep === i
                            ? `0 0 25px ${s.glow}`
                            : hovered === i
                            ? `0 0 14px 3px ${s.glow}`
                            : "none",
                        transform: activeStep === i ? "scale(1.12)" : "scale(1)",
                        transition: "all .35s ease",
                      }}
                    >
                      {s.icon}
                    </div>

                    <p className="font-mono2 text-[9px] tracking-[0.16em] uppercase mb-1" style={{ color: s.color }}>
                      {s.phase}
                    </p>
                    <p className="font-syne text-[13px] font-bold text-white leading-snug whitespace-pre-line">
                      {s.title}
                    </p>

                    {/* expand on hover */}
                    <div className={`card-expand${hovered === i ? " open" : ""}`} style={{ marginTop: hovered === i ? 10 : 0 }}>
                      <div>
                        <p className="font-mono2 text-[10.5px] leading-relaxed text-white/95 mb-2.5 pt-1">
                          {s.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {s.tags.map(t => (
                            <span key={t} className="font-mono2 text-[9px] px-2 py-[3px] rounded-full text-white/85 border border-white/10"
                              style={{ background: "rgba(255,255,255,0.04)" }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* scroll hint */}
          <div className="absolute bottom-3.5 right-4 font-mono2 text-[14px] tracking-widest text-white flex items-center gap-1.5 z-20 pointer-events-none">
            <svg width="13" height="9" viewBox="0 0 13 9" fill="none">
              <path d="M1 4.5h11M7.5 1l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            scroll to explore
          </div>
        </div>
      </section>
    </>
  );
}