import Link from "next/link";

// A titled row that scrolls sideways, one card at a time: the Upcoming and
// Watch rows on the home page.
export function Shelf({
  id,
  title,
  href,
  linkLabel = "See all",
  children,
}: {
  id: string;
  title: string;
  href?: string;
  linkLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="py-10 sm:py-14">
      <div className="mx-auto mb-6 flex max-w-[1400px] items-end justify-between gap-6 px-5 sm:px-8">
        <h2 id={id} className="font-wide text-2xl font-black uppercase text-paper sm:text-3xl">
          {title}
        </h2>
        {href && (
          <Link
            href={href}
            className="font-wide inline-flex min-h-10 items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted transition-colors hocus:text-paper"
          >
            {linkLabel}
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M5 12h14m-7-7l7 7-7 7"/></svg>
          </Link>
        )}
      </div>
      {/* Lines up with the page's 1400px column, then runs off the right edge. */}
      <ul
        tabIndex={0}
        aria-labelledby={id}
        className="flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] sm:scroll-px-8 sm:px-8 xl:scroll-px-[calc((100vw-1400px)/2+2rem)] xl:px-[calc((100vw-1400px)/2+2rem)]"
      >
        {children}
      </ul>
    </section>
  );
}

/** One card in a shelf: most of a phone screen, a third of a laptop's. */
export const shelfItem = "w-[82%] shrink-0 snap-start sm:w-[44%] lg:w-[31%] xl:w-[23%]";
