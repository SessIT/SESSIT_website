import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logoImg from "../assets/sess-logo.png";
import pdf from "../assets/IT_Brouchure_compressed.pdf";
import { scrollToId, scrollToIdWhenReady } from "./scrollTo";

const MAP_URL = "https://maps.app.goo.gl/odS8uhexwdionRs16";
const WHATSAPP = "https://wa.me/917548873688";
const EMAIL = "itteam@sess.co.in";

const PAGES = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
];

const SERVICES = [
  "AI Agents Development & Deployment",
  "ERP Software & Implementation",
  "Software Development",
  "Web Design & Development",
  "Mobile App Development",
  "Digital Marketing & SEO",
  "Bulk SMS & Email Marketing",
];

// grid cells (column, row on the 56px grid) that softly light up in turn
const CELLS = [[2, 1], [5, 3], [9, 0], [13, 2], [17, 1], [21, 4], [24, 2], [7, 6], [15, 7], [26, 6]];

const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sesschennai/", path: "M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100067759313976", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
  { label: "Instagram", href: "https://www.instagram.com/sesschennai/", path: "M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2c-2.7 0-3.1 0-4.1.1C3.6 2.3 2.3 3.6 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 4.3 1.5 5.6 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c4.3-.2 5.6-1.5 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-4.3-1.5-5.6-5.8-5.8C15.1 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 3.1.1 4 1 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 3.1-1 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-3.1-.1-4-1-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C3.9 4.8 4.8 3.9 8 3.9c1-.1 1.3-.1 4-.1z" },
  { label: "X", href: "https://x.com/sesschennai", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.907-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
];

export default function Footer() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // HashRouter: scroll to a section, going back to the home page first if needed.
  const goTo = (id) => {
    if (pathname === "/" && scrollToId(id)) return;
    navigate("/");
    setTimeout(() => scrollToIdWhenReady(id), 80);
  };

  // play the entrance once the dark part scrolls into view
  const mainRef = useRef(null);
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // ring around "back to top" shows how far down the page the visitor is
  const topRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        topRef.current?.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(3) : 0);
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // the grid (top) and the card border (bottom) brighten around the mouse
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--fx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--fy", `${e.clientY - r.top}px`);
  };
  const onCard = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };

  return (
    <footer className="ag-foot">
      {/* 1 · light grid area with the call-to-action band (unchanged) */}
      <div className="ag-foot__top" onPointerMove={onMove}>
        <div className="ag-foot__glow" aria-hidden="true"><span /><span /></div>
        <div className="ag-foot__grid-bg" aria-hidden="true" />
        <div className="ag-foot__grid-spot" aria-hidden="true" />
        <div className="ag-foot__cells" aria-hidden="true">
          {CELLS.map(([c, r], i) => (
            <i key={i} style={{ left: c * 56, top: r * 56, animationDelay: `${i * 0.9}s` }} />
          ))}
        </div>

        {/* call-to-action band */}
        <div className="ag-foot__cta">
          <div>
            <p className="ag-eyebrow"><span className="ag-dot" /> Let&rsquo;s work together</p>
            <h2>Have a project in mind?</h2>
            <p className="ag-foot__cta-sub">Tell us what you need. We reply within one working day.</p>
          </div>
          <div className="ag-foot__cta-btns">
            <Link to="/contact" className="ag-btn ag-btn--accent">
              Let&rsquo;s talk <span className="ag-btn__icon" aria-hidden="true">↗</span>
            </Link>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="ag-foot__wa">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp us
            </a>
          </div>
        </div>

      </div>

      {/* 2 · dark "bento" of cards */}
      <div className="ag-foot__main" ref={mainRef}>
        <div className="ag-foot__mesh" aria-hidden="true"><span /><span /><span /></div>
        <div className="ag-foot__lines" aria-hidden="true" />

        <div className="ag-foot__bento">
          <div className="ag-fcard ag-fcard--brand" onPointerMove={onCard}>
            <div className="ag-foot__logo">
              <img src={logoImg} alt="" width="271" height="260" />
              <strong>SESS IT</strong>
            </div>
            <p>An AI-first IT team in Chennai. AI agents, ERP, software, websites, apps and marketing for growing businesses.</p>
            <div className="ag-foot__brand-row">
              <a href={pdf} target="_blank" rel="noreferrer" className="ag-foot__profile">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                </svg>
                Company profile
              </a>
              <div className="ag-foot__social">
                {SOCIAL.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <nav className="ag-fcard ag-fcard--links" aria-label="Footer" onPointerMove={onCard}>
            <h3>Company</h3>
            <ul>
              {PAGES.map((p, i) => (
                <li key={p.id} style={{ "--i": i }}>
                  <button type="button" onClick={() => goTo(p.id)}>{p.label}<span aria-hidden="true">→</span></button>
                </li>
              ))}
              <li style={{ "--i": 4 }}><Link to="/contact">Contact<span aria-hidden="true">→</span></Link></li>
            </ul>
          </nav>

          <div className="ag-fcard ag-fcard--svc" onPointerMove={onCard}>
            <h3>Services</h3>
            <ul>
              {SERVICES.map((s, i) => (
                <li key={s} className="ag-foot__svc" style={{ "--i": i }}>
                  <button type="button" onClick={() => goTo("services")}>
                    <i aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>{s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="ag-fcard ag-fcard--contact" onPointerMove={onCard}>
            <h3>Get in touch</h3>
            <a className="ag-foot__line" href="tel:+917548873688">
              <span className="ag-foot__ic ag-foot__ic--ring" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </span>
              <span><small>Call us</small>+91 75488 73688</span>
            </a>
            <a className="ag-foot__line" href={WHATSAPP} target="_blank" rel="noreferrer">
              <span className="ag-foot__ic ag-foot__ic--wa" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </span>
              <span><small>WhatsApp</small>+91 75488 73688</span>
            </a>
            <a className="ag-foot__line" href={`mailto:${EMAIL}`}>
              <span className="ag-foot__ic ag-foot__ic--mail" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 7 10-7" /></svg>
              </span>
              <span><small>Email</small>{EMAIL}</span>
            </a>
            <a className="ag-foot__line" href={MAP_URL} target="_blank" rel="noopener noreferrer">
              <span className="ag-foot__ic ag-foot__ic--pin" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
              </span>
              <span><small>Office</small>Iyyappanthangal, Chennai</span>
            </a>
          </div>

        </div>

      </div>

      {/* 3 · bottom bar */}
      <div className="ag-foot__bar">
        <div className="ag-foot__bar-in">
          <p>© {new Date().getFullYear()} Sri Eswari Scientific Solution Pvt Ltd</p>
          <p className="ag-foot__made">Built with <span aria-hidden="true">♥</span> in Chennai</p>
          <button type="button" className="ag-foot__up" ref={topRef} onClick={() => goTo("top")} aria-label="Back to top">
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="20" pathLength="1" className="ag-foot__up-track" />
              <circle cx="22" cy="22" r="20" pathLength="1" className="ag-foot__up-ring" />
            </svg>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
