// The app uses HashRouter, so "#section" links would change the route.
// Scroll to the section by id instead.
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

// Same, but waits (up to ~3 s) for a section that is still loading,
// e.g. right after switching pages or before the lower sections arrive.
export function scrollToIdWhenReady(id, tries = 30) {
  if (scrollToId(id) || tries <= 0) return;
  setTimeout(() => scrollToIdWhenReady(id, tries - 1), 100);
}
