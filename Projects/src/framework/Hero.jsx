import { useState, useEffect, useRef } from "react";
import img1 from "../assets/Web-designer-hero-banner.png";
import img2 from "../assets/hero-graphic-dn.png";
import img3 from "../assets/hero-web-dev.png";
import { Link } from "react-router-dom";

/* ─── floating y-offset hook ─── */
const useFloat = (delay = 0) => {
  const [y, setY] = useState(0);
  const raf = useRef();
  const t0 = useRef();
  useEffect(() => {
    const tick = (ts) => {
      if (!t0.current) t0.current = ts;
      setY(Math.sin(((ts - t0.current) / 1000) * 1.5 + delay) * 12);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [delay]);
  return y;
};

const SERVICES = [
  { label: "UI/UX SYSTEMS",      icon: "◈" },
  { label: "FULL STACK DEV",       icon: "⬡" },
  { label: "BRAND IDENTITY",       icon: "◎" },
  { label: "CLOUD INFRA",          icon: "⬢" },
  { label: "MODERN WEB APPS",      icon: "◇" },
  { label: "AI AUTOMATION",        icon: "⬟" },
];

/* stable random values so they don't re-roll on render */
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  size: 2 + (i * 7 % 5),
  top:  (i * 37 % 97),
  left: (i * 53 % 99),
  delay: (i * 11 % 50) / 10,
  dur:   5 + (i * 7 % 8),
  op:    0.15 + (i * 3 % 40) / 100,
}));

const SQUARES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  w:  20 + (i * 17 % 60),
  h:  20 + (i * 13 % 60),
  top:  (i * 41 % 95),
  left: (i * 67 % 95),
  dur:  3 + (i * 7 % 5),
  delay: (i * 9 % 30) / 10,
}));

export default function Hero() {
  const [mouse, setMouse]       = useState({ x: 50, y: 50 });
  const [active, setActive]     = useState(null);
  const [count, setCount]       = useState({ p: 0, c: 0, y: 0 });
  const [btnHover, setBtnHover] = useState(false);
  const sectionRef = useRef(null);

  const y0 = useFloat(0);
  const y1 = useFloat(Math.PI / 2);
  const y2 = useFloat(Math.PI);

  /* count-up animation */
  useEffect(() => {
    const targets = { p: 150, c: 98, y: 7 };
    let elapsed = 0;
    const id = setInterval(() => {
      elapsed += 16;
      const prog = Math.min(elapsed / 1800, 1);
      const ease = 1 - Math.pow(1 - prog, 3);
      setCount({
        p: Math.round(targets.p * ease),
        c: Math.round(targets.c * ease),
        y: Math.round(targets.y * ease),
      });
      if (prog >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, []);

  /* cursor glow tracking */
  useEffect(() => {
    const el = sectionRef.current;
    const fn = (e) => {
      const r = el.getBoundingClientRect();
      setMouse({
        x: ((e.clientX - r.left) / r.width)  * 100,
        y: ((e.clientY - r.top)  / r.height) * 100,
      });
    };
    el?.addEventListener("mousemove", fn);
    return () => el?.removeEventListener("mousemove", fn);
  }, []);

  return (
    <>
      <style>{`
        @keyframes gridBreath  { 0%,100%{opacity:.4} 50%{opacity:.85} }
        @keyframes squarePop   { 0%{transform:scale(0) rotate(0deg);opacity:0} 45%{transform:scale(1) rotate(14deg);opacity:.22} 100%{transform:scale(0) rotate(28deg);opacity:0} }
        @keyframes ptDrift     { 0%{transform:translateY(0) translateX(0) scale(1);opacity:var(--op)} 50%{transform:translateY(-26px) translateX(10px) scale(1.5);opacity:calc(var(--op)*1.9)} 100%{transform:translateY(12px) translateX(-8px) scale(.7);opacity:calc(var(--op)*.35)} }
        @keyframes dotBlink    { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(.35);opacity:.25} }
        @keyframes badgeDrop   { from{opacity:0;transform:translateY(-16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes lineUp      { from{opacity:0;transform:translateY(30px) skewX(-3deg)} to{opacity:1;transform:translateY(0) skewX(0)} }
        @keyframes ringSpin    { to{transform:rotate(360deg)} }
        @keyframes corePulse   { 0%,100%{box-shadow:0 0 18px rgba(96,220,239,.8),0 0 40px rgba(96,220,239,.3);transform:scale(1)} 50%{box-shadow:0 0 36px rgba(96,220,239,1),0 0 65px rgba(96,220,239,.55);transform:scale(1.08)} }
        @keyframes chipsIn     { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes rightIn     { from{opacity:0;transform:translateX(34px)} to{opacity:1;transform:translateX(0)} }
        @keyframes shadowPulse { from{opacity:.4;width:55%} to{opacity:.9;width:75%} }
        @keyframes scrollThumb { 0%{top:-50%} 100%{top:100%} }
        @keyframes statBarIn   { from{transform:scaleX(0)} to{transform:scaleX(1)} }

        .anim-grid     { animation: gridBreath 9s ease-in-out infinite }
        .anim-square   { animation: squarePop var(--sqd) ease-in-out var(--sqdelay) infinite }
        .anim-pt       { animation: ptDrift var(--pdur) ease-in-out var(--pdelay) infinite alternate }
        .anim-dot      { animation: dotBlink 1.6s ease-in-out infinite }
        .anim-badge    { animation: badgeDrop .6s cubic-bezier(.34,1.56,.64,1) .2s both }
        .anim-l0       { animation: lineUp .75s cubic-bezier(.16,1,.3,1) .42s both }
        .anim-l1       { animation: lineUp .75s cubic-bezier(.16,1,.3,1) .58s both }
        .anim-l2       { animation: lineUp .75s cubic-bezier(.16,1,.3,1) .72s both }
        .anim-l3       { animation: lineUp .75s cubic-bezier(.16,1,.3,1) .86s both }
        .anim-chips    { animation: chipsIn .7s ease 1.05s both }
        .anim-right    { animation: rightIn .9s cubic-bezier(.16,1,.3,1) .65s both }
        .anim-ring1    { animation: ringSpin 2.4s linear infinite }
        .anim-ring2    { animation: ringSpin 5s linear reverse infinite }
        .anim-core     { animation: corePulse 2.4s ease-in-out infinite }
        .anim-shadow   { animation: shadowPulse 3s ease-in-out infinite alternate }
        .anim-scroll   { animation: scrollThumb 2s ease-in-out infinite }
        .anim-statbar  { animation: statBarIn .5s cubic-bezier(.34,1.56,.64,1) forwards }

        .stat-col { position:relative; }
        .stat-col::before {
          content:''; position:absolute; top:0; left:0; right:0; height:2px;
          background:#60dcef; transform:scaleX(0); transform-origin:left;
          transition:transform .4s cubic-bezier(.34,1.56,.64,1);
        }
        .stat-col:hover::before { transform:scaleX(1) }
        .stat-col:hover { background:rgba(96,220,239,.05) }

        .chip-item:hover, .chip-item.on {
          background: rgba(96,220,239, 0.15) !important;
          color: #60dcef !important;
          border-color: #60dcef !important;
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(96,220,239, 0.25);
        }
      `}</style>

      <section
        ref={sectionRef}
        className="relative flex flex-col w-full min-h-screen overflow-hidden"
        style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}
      >
        {/* ══ BACKGROUND LAYERS ══ */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(171deg, rgb(160 41 246 / 92%) 25%, rgb(107 0 211 / 74%) 40% 50%, rgb(213 197 255) 75%)"
        }} />

        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(circle 600px at ${mouse.x}% ${mouse.y}%, rgba(255,255,255,0.08) 0%, transparent 60%)`,
          transition: "background .05s linear",
        }} />

        <div className="absolute inset-0 pointer-events-none anim-grid" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        {SQUARES.map((s) => (
          <div
            key={s.id}
            className="absolute rounded-lg anim-square"
            style={{
              width: s.w, height: s.h,
              top: `${s.top}%`, left: `${s.left}%`,
              background: "rgba(255,255,255,.05)",
              "--sqd": `${s.dur}s`, "--sqdelay": `${s.delay}s`,
            }}
          />
        ))}

        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full anim-pt"
            style={{
              width: p.size, height: p.size,
              top: `${p.top}%`, left: `${p.left}%`,
              background: "#60dcef",
              boxShadow: "0 0 8px rgba(96,220,239,.6)",
              "--pdur": `${p.dur}s`, "--pdelay": `${p.delay}s`, "--op": p.op,
            }}
          />
        ))}

        {/* ══ TOP CONTENT ══ */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-10 px-6 pt-20 pb-4 md:flex-row md:gap-16 sm:px-10 md:px-16 md:pt-28">

          {/* ── LEFT (Updated for Premium Contrast & Size) ── */}
          <div className="flex-1 w-full max-w-2xl">

            {/* Premium Pill Badge */}
            <div className="inline-flex items-center gap-4 mb-8 anim-badge">
              <div
                className="inline-flex items-center gap-2.5 px-5 py-2 text-[#fff] text-[0.7rem] font-bold uppercase tracking-[.15em] rounded-full border border-[rgba(96,220,239,0.4)] backdrop-blur-md"
                style={{
                  background: "rgba(96,220,239,0.1)",
                  boxShadow: "0 4px 20px rgba(96,220,239,0.15)",
                }}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#60dcef] anim-dot"
                  style={{ boxShadow: "0 0 8px rgba(96,220,239,0.8)" }}
                />
                ⚡ SESS IT TEAM
              </div>
            </div>

            {/* Refined Headline - Reduced sizes, eliminated hard strokes */}
            <h1 className="flex flex-col gap-2" style={{ margin: 0 }}>
              <span
                className="block anim-l0"
                style={{
                  fontSize: "clamp(2.5rem, 4.5vw, 3.5rem)",
                  fontStyle: "italic",
                  fontWeight: 900,
                  color: "#60dcef",
                  textShadow: "0 4px 24px rgba(96,220,239,0.3)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                SYSTEMATIC
              </span>

              <span
                className="block uppercase anim-l1"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  textShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.1,
                }}
              >
                INFRASTRUCTURE
              </span>

              <span
                className="flex items-center gap-4 mt-2 uppercase anim-l2"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  textShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.1,
                }}
              >
                {/* Premium Crosshair Icon (Scaled down to match) */}
                <span className="relative inline-flex items-center justify-center w-10 h-10 shrink-0">
                  <span
                    className="absolute inset-0 rounded-full anim-ring1"
                    style={{
                      border: "2px solid transparent",
                      borderTopColor: "#60dcef",
                      borderRightColor: "rgba(96,220,239,.3)",
                    }}
                  />
                  <span
                    className="absolute inset-[4px] rounded-full anim-ring2"
                    style={{ border: "1px dashed rgba(96,220,239,.4)" }}
                  />
                  <span
                    className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[1rem] font-black text-[#1a1a2e] anim-core"
                    style={{ background: "#60dcef" }}
                  >
                    +
                  </span>
                </span>
                DIGITAL DESIGN
              </span>

              <span
                className="block uppercase anim-l3"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  textShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.1,
                }}
              >
                &amp; DEVELOPMENT
              </span>
            </h1>

            {/* Clean Service Chips */}
            <div className="flex flex-wrap gap-3 mt-10 anim-chips">
              {SERVICES.map((s, i) => (
                <span
                  key={i}
                  className={`chip-item inline-flex items-center gap-2 px-4 py-2.5 text-[.65rem] font-bold uppercase tracking-[.15em] text-white/80 cursor-pointer transition-all duration-300 border border-white/10 rounded-full ${active === i ? "on" : ""}`}
                  style={{
                    background: "rgba(255,255,255,.03)",
                    backdropFilter: "blur(12px)",
                  }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                >
                  <span className="text-[.85rem] text-[#60dcef]">{s.icon}</span>
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          {/* ── RIGHT (Adjusted Button contrast to match Left side) ── */}
          <div className="flex-1 max-w-[440px] flex flex-col gap-0 pt-8 anim-right">
            <div className="flex items-center gap-3 mb-5">
              <span
                className="h-px max-w-[80px] flex-1"
                style={{ background: "linear-gradient(90deg,#60dcef,rgba(255,255,255,.15),transparent)" }}
              />
              <span className="text-[#60dcef] text-[.65rem] font-bold uppercase tracking-[.25em]">
                What we do
              </span>
            </div>

            <p className="text-[1.1rem] font-normal leading-[1.8] text-white/90 mb-8 tracking-wide">
              We build{" "}
              <strong className="text-[#60dcef] font-semibold">
                premium digital experiences
              </strong>{" "}
              engineered for modern businesses — from intelligent web platforms
              and scalable infrastructures to high-converting UI/UX systems that
              elevate your brand presence.
            </p>

            <div className="flex mb-8" style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
              {[
                // { val: `${count.p}+`, label: "Projects" },
                // { val: `${count.c}%`, label: "Satisfaction" },
                // { val: `${count.y}yr`, label: "Industry" },
                { val: "24/7", label: "Support" },
                { val: "100%", label: "Commitment" },
                { val: "AI", label: "Powered" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="flex-1 px-3 pt-5 pb-4 transition-colors duration-300 cursor-default stat-col"
                  style={{ borderRight: i < 2 ? "1px solid rgba(255,255,255,.08)" : "none" }}
                >
                  <div
                    className="text-[2rem] font-bold leading-none tracking-tight"
                    style={{
                      color: "#ffffff",
                      textShadow: "0 4px 12px rgba(0,0,0,.15)",
                    }}
                  >
                    {s.val}
                  </div>
                  <div className="text-[.65rem] text-[#60dcef] uppercase tracking-[.15em] mt-2 font-semibold">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <p
              className="text-[.95rem] leading-[1.7] text-white/60 mb-10 pl-5 relative"
              style={{
                borderLeft: "2px solid",
                borderImageSlice: 1,
                borderImageSource: "linear-gradient(to bottom,#60dcef,rgba(255,255,255,.05))",
              }}
            >
              Our mission — deliver powerful, systematic, future-ready IT
              solutions combining innovation, creativity and performance into
              one seamless experience.
            </p>

            {/* ── PREMIUM CTA BUTTON ── */}
            <Link to="/contact" className="relative z-10">
                <button
                  className="group relative inline-flex items-center gap-4 w-fit overflow-hidden px-8 py-4 rounded-full border border-[#60dcef] transition-all duration-500"
                  style={{
                    background: btnHover ? "#60dcef" : "rgba(96,220,239,0.25)",
                    boxShadow: btnHover
                      ? "0 8px 32px rgba(96,220,239,0.4), 0 0 60px rgba(96,220,239,0.15)"
                      : "0 4px 16px rgba(96,220,239,0.1)",
                    transform: btnHover ? "translateY(-3px)" : "translateY(0)",
                    backdropFilter: "blur(10px)",
                  }}
                  onMouseEnter={() => setBtnHover(true)}
                  onMouseLeave={() => setBtnHover(false)}
                >
                  <span
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      background: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,.25) 50%, transparent 100%)",
                      transform: btnHover ? "translateX(100%)" : "translateX(-100%)",
                      transition: "transform .6s ease",
                    }}
                  />

                  
                    <span
                      className="relative z-10 text-[.75rem] font-bold uppercase tracking-[.2em]"
                      style={{
                        color: btnHover ? "#1a1a2e" : "#ffffff",
                        transition: "color .3s ease",
                      }}
                    >
                      BUILD YOUR DIGITAL FUTURE
                    </span>
                  

                  <span
                    className="relative z-10 inline-flex items-center justify-center w-8 h-8 text-sm font-bold transition-all duration-300 rounded-full"
                    style={{
                      background: btnHover ? "rgba(26,26,46,.15)" : "rgba(0,0,0,.15)",
                      color: btnHover ? "#1a1a2e" : "#60dcef",
                      transform: btnHover ? "translateX(6px) rotate(-45deg)" : "translateX(0) rotate(0)",
                    }}
                  >
                    →
                  </span>
                </button>
            </Link>
            
          </div>
        </div>

        {/* ══ BOTTOM IMAGES ══ */}
        <div className="relative z-10 flex flex-row items-end justify-start gap-64 px-16 pt-8 pb-12">
          {[img1, img2, img3].map((src, i) => (
            <div key={i} className="relative group">
              <div
                className="absolute h-5 -translate-x-1/2 rounded-full -bottom-2 left-1/2 anim-shadow"
                style={{
                  width: "65%",
                  background: "rgba(107,0,211,.5)",
                  filter: "blur(12px)",
                }}
              />
              <img
                src={src}
                alt={["Web Developer", "Graphic Designer", "Web Designer"][i]}
                className="w-[220px] h-[220px] object-contain block transition-all duration-500 group-hover:scale-105"
                style={{
                  transform: `translateY(${[y0, y1, y2][i]}px)`,
                  filter: "drop-shadow(0 10px 24px rgba(107,0,211,.4))",
                  transition: "filter .4s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.filter = "drop-shadow(0 12px 32px rgba(96,220,239,.5))" }}
                onMouseLeave={(e) => { e.currentTarget.style.filter = "drop-shadow(0 10px 24px rgba(107,0,211,.4))" }}
              />
            </div>
          ))}
        </div>

        {/* ── Scroll indicator ── */}
        <div className="absolute bottom-10 right-12 z-20 flex flex-col items-center gap-[8px] anim-chips">
          <span
            className="text-white/40 uppercase tracking-[.25em] font-semibold"
            style={{ fontSize: ".55rem", writingMode: "vertical-rl" }}
          >
            Scroll
          </span>
          <div
            className="w-[1.5px] h-12 relative overflow-hidden rounded-full"
            style={{ background: "rgba(255,255,255,.1)" }}
          >
            <div
              className="absolute left-0 w-full anim-scroll"
              style={{
                height: "50%",
                top: "-50%",
                background: "linear-gradient(to bottom,#60dcef,transparent)",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}