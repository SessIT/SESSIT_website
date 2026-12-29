import { useEffect } from "react";

/* Fades sections in as they scroll into view. Each caller watches the
   sections that have not appeared yet, so parts that load later still animate. */
export default function useReveal() {
  useEffect(() => {
    // every section that has not appeared yet (also re-picks sections after
    // React's development double-run, which disconnects the first observer)
    const targets = document.querySelectorAll(
      "main > section:not(.is-visible), main > div:not(.is-visible)"
    );
    if (!targets.length) return;

    targets.forEach((t) => t.classList.add("reveal-ready"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px" }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);
}
