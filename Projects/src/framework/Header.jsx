import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/sess_logo_white.png";
import { scrollToId, scrollToIdWhenReady } from "./scrollTo";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", route: "/contact" },
];

const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sesschennai/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100067759313976" },
  { label: "Instagram", href: "https://www.instagram.com/sesschennai/" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top"); // section in view, or "contact"
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const progRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const goTo = (id) => {
    setOpen(false);
    if (pathname === "/" && scrollToId(id)) return;
    navigate("/");
    setTimeout(() => scrollToIdWhenReady(id), 80);
  };

  const NavItem = ({ item, className }) => {
    const on = item.route ? active === "contact" : active === item.id;
    const cls = `${className}${on ? " is-active" : ""}`;
    return item.route ? (
      <Link to={item.route} className={cls} aria-current={on ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>
    ) : (
      <button type="button" className={cls} aria-current={on ? "true" : undefined} onClick={() => goTo(item.id)}>{item.label}</button>
    );
  };

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 40);
      // reading progress line under the header
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progRef.current) progRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      if (pathname !== "/") { setActive("contact"); return; }
      // the last section whose top has passed 40% of the screen is the active one
      let current = "top";
      for (const item of NAV) {
        if (!item.id) continue;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  // slide the highlight pill under the active link
  useEffect(() => {
    const place = () => {
      const nav = navRef.current, pill = pillRef.current;
      const link = nav?.querySelector(".is-active");
      if (!nav || !pill) return;
      if (!link) { pill.style.opacity = "0"; return; }
      pill.style.opacity = "1";
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`ag-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="ag-header__inner">
          <button type="button" className="ag-header__logo" aria-label="SESS home" onClick={() => goTo("top")}>
            <img src={logo} alt="SESS" width="570" height="93" />
          </button>

          <nav className="ag-header__nav" aria-label="Main" ref={navRef}>
            <span className="ag-header__pill" ref={pillRef} aria-hidden="true" />
            {NAV.map((item) => (
              <NavItem key={item.label} item={item} className="ag-header__link" />
            ))}
          </nav>

          <div className="ag-header__actions">
            <ThemeToggle />
            <Link to="/contact" className="ag-btn ag-btn--accent ag-header__cta">
              Let&rsquo;s talk
              <span className="ag-btn__icon" aria-hidden="true">↗</span>
            </Link>
            <button
              type="button"
              className={`ag-burger ${open ? "is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <span className="ag-header__progress" ref={progRef} aria-hidden="true" />
      </header>

      {/* Full-screen mobile menu */}
      <div className={`ag-menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav className="ag-menu__nav">
          {NAV.map((item, i) => (
            <div
              key={item.label}
              className="ag-menu__row"
              style={{ transitionDelay: open ? `${0.08 + i * 0.06}s` : "0s" }}
            >
              <span className="ag-menu__num">0{i + 1}</span>
              <NavItem item={item} className="ag-menu__link" />
            </div>
          ))}
        </nav>
        <div className="ag-menu__foot">
          <div>
            <p className="ag-eyebrow">Get in touch</p>
            <a href="mailto:itteam@sess.co.in">itteam@sess.co.in</a>
            <a href="tel:+917548873688">+91 75488 73688</a>
          </div>
          <div className="ag-menu__social">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
