import { useEffect } from "react";

/* Gives cards across the site a gentle 3D tilt towards the mouse.
   Uses the separate CSS `rotate` property, so each card's own hover
   `transform` (lift, slide…) keeps working. Desktop mouse only. */
const SELECTOR = ".ag-why__card, .ag-grp__card, .ag-fcard, .ag-ct__channel, .ag-rmv__card";
const MAX = 7; // degrees

export default function Tilt3D() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let current = null;
    let raf = 0;

    // ease back to flat (the cards' own CSS transitions are left untouched)
    const reset = (el) => {
      const from = el.style.rotate;
      el.style.rotate = "";
      if (from) el.animate([{ rotate: from }, { rotate: "none" }], { duration: 400, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    };

    const onMove = (e) => {
      const el = e.target.closest?.(SELECTOR);
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;  // -0.5 … 0.5
        const dy = (e.clientY - r.top) / r.height - 0.5;
        const angle = Math.min(1, Math.hypot(dx, dy) * 2) * MAX;
        // spin around an axis at right angles to the mouse offset
        el.style.rotate = `${(-dy).toFixed(3)} ${dx.toFixed(3)} 0 ${angle.toFixed(2)}deg`;
      });
    };
    const onLeave = () => { if (current) reset(current); current = null; };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}
