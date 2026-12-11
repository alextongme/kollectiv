// The site's sections, in nav order, each with its riso ink (see globals.css).
export const sections = [
  { href: "/", label: "Blog", tone: "tone-pink" },
  { href: "/about", label: "About", tone: "tone-violet" },
  { href: "/artists", label: "Artists", tone: "tone-aqua" },
  { href: "/events", label: "Events", tone: "tone-yellow" },
  { href: "/radio", label: "Radio", tone: "tone-green" },
  { href: "/contact", label: "Contact", tone: "tone-orange" },
];

/** Whether a path is inside a section. The blog owns the home page and /blog/*. */
export function inSection(pathname: string, href: string) {
  return href === "/" ? pathname === "/" || pathname.startsWith("/blog") : pathname.startsWith(href);
}

/** The ink of the section a path is in; pink outside every section. */
export function toneOf(pathname: string) {
  return sections.find((s) => inSection(pathname, s.href))?.tone ?? "tone-pink";
}
