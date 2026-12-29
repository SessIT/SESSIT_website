import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/* The shared "2050" layer for the whole site:
   1. holographic glass edges that follow the mouse on cards
   2. section headings that rise smoothly into place the first time they appear
   3. a soft cursor ring with magnetic buttons (desktop mouse only)
   4. a light trail on the left that fills as you scroll, with a mark per section
   Everything is skipped or toned down for touch screens and reduced motion. */

const HOLO = ".ag-grp__card, .ag-faq__item, .ag-ct__channel, .ag-rmv__card, .ag-need__fix";
const HEADINGS = "main h2, .ag-ct h1, .ag-ct h2";
const MAGNETIC = ".ag-btn, .ag-bot__launcher, .ag-fab__btn, .ag-header__cta";
/* Headings rise and come into focus smoothly the first time they appear. */
function reveal(el) {
  if (el.dataset.revealed) return;
  el.dataset.revealed = "1";
  el.classList.add("is-in");
}

export default function Fx2050() {
  const ringRef = useRef(null);
  const trailRef = useRef(null);
  const { pathname } = useLocation();

  const fine = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1 + 3: holo edges, cursor ring, magnetic buttons */
  useEffect(() => {
    if (!fine) return;
    const ring = ringRef.current;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    let magnet = null;

    const onMove = (e) => {
      x = e.clientX; y = e.clientY;

      // holographic edge: light comes from the mouse position on the card
      const card = e.target.closest?.(HOLO);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--hx", `${((x - r.left) / r.width) * 100}%`);
        card.style.setProperty("--hy", `${((y - r.top) / r.height) * 100}%`);
      }

      // magnetic buttons lean towards the cursor
      const m = reduce ? null : e.target.closest?.(MAGNETIC);
      if (magnet && magnet !== m) { magnet.style.translate = ""; }
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) * 0.22;
        const dy = (y - (r.top + r.height / 2)) * 0.3;
        m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }

      const hot = e.target.closest?.("a, button, input, textarea, select, [role=button]");
      ring.classList.toggle("is-hot", !!hot);
      ring.classList.toggle("is-text", !!e.target.closest?.("input, textarea"));
    };
    const loop = () => {
      // the ring follows the normal cursor with a little lag
      rx += (x - rx) * (reduce ? 1 : 0.2);
      ry += (y - ry) * (reduce ? 1 : 0.2);
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");
    const onOut = (e) => { if (!e.relatedTarget) { x = y = -100; } };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointerout", onOut);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerout", onOut);
    };
  }, [fine, reduce]);

  /* 2: reveal headings when they first come into view (also ones that load later) */
  useEffect(() => {
    if (reduce) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    const watch = () => document.querySelectorAll(HEADINGS).forEach((h) => {
      if (!h.dataset.revealed && !h.dataset.watch) {
        h.dataset.watch = "1";
        h.classList.add("ag-hreveal");
        io.observe(h);
      }
    });
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [reduce, pathname]);

  /* 4: light trail — progress + one mark per home-page section */
  useEffect(() => {
    const trail = trailRef.current;
    if (!trail) return;
    const fill = trail.querySelector(".ag-trail__fill");
    const marks = trail.querySelector(".ag-trail__marks");
    let raf = 0;

    const placeMarks = () => {
      marks.innerHTML = "";
      if (pathname !== "/") return; // section marks only on the home page
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      document.querySelectorAll("main > section, main > div").forEach((s) => {
        const top = s.getBoundingClientRect().top + window.scrollY;
        const i = document.createElement("i");
        i.style.top = `${Math.min(100, (top / max) * 100)}%`;
        marks.appendChild(i);
      });
    };
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      trail.style.setProperty("--p", p.toFixed(4));
      fill.style.transform = `scaleY(${p})`;
      [...marks.children].forEach((m) => m.classList.toggle("is-on", parseFloat(m.style.top) / 100 <= p + 0.002));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const relayout = () => { placeMarks(); update(); };

    relayout();
    const t = setTimeout(relayout, 1500); // after the lower sections load
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", relayout);
    const ro = new ResizeObserver(relayout);
    ro.observe(document.body);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", relayout);
      ro.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <div className="ag-trail" ref={trailRef} aria-hidden="true">
        <span className="ag-trail__fill" />
        <span className="ag-trail__head" />
        <span className="ag-trail__marks" />
      </div>
      {fine && <div className="ag-cursor" ref={ringRef} aria-hidden="true" />}
    </>
  );
}
