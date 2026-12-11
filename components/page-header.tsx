// The top of a list page: a small label, a big wide-caps title, an optional
// line under it, and an optional count on the right.
export function PageHeader({
  label,
  title,
  intro,
  aside,
}: {
  label: string;
  title: React.ReactNode;
  intro?: string;
  aside?: string;
}) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6 px-5 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
        <div className="min-w-0">
          <p className="font-wide text-[12px] font-bold uppercase tracking-wider text-tone">{label}</p>
          <h1 className="font-wide riso-offset mt-4 text-5xl font-extrabold uppercase leading-[0.95] text-paper sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{intro}</p>}
        </div>
        {aside && (
          <p className="font-wide hidden shrink-0 text-[12px] font-bold uppercase tracking-wider text-faint sm:block">
            {aside}
          </p>
        )}
      </div>
    </header>
  );
}

// A section title with a rule in the section's ink running to the right edge.
export function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div className="mb-8 flex items-center gap-6">
      <h2 id={id} className="font-wide shrink-0 text-lg font-extrabold uppercase text-paper">
        {children}
      </h2>
      <div className="h-px flex-1 bg-tone" />
    </div>
  );
}
