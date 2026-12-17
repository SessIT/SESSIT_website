// The app uses HashRouter, so "#section" links would change the route.
// Scroll to the section by id instead.
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}
