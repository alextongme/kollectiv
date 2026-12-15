import Link from "next/link";
import { btnPrimary, btnSecondary } from "@/lib/ui";
import { InkTrail } from "@/components/ink-trail";

export default function AboutPage() {
  return (
    <div className="tone-violet relative min-h-[85vh]">
      {/* DEMO ONLY (ui-ideas): the home hero's ink trail, mounted here too
          because this page needs no database to render locally. Remove this
          line and the `relative` above before merging. */}
      <InkTrail />
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          {/* Sized in container units, so the wordmark always fills its column */}
          <div className="@container flex flex-col justify-center">
            <p className="font-wide text-[12px] font-bold uppercase tracking-wider text-tone">
              About · Est. 2016 · New York City
            </p>
            <h1 className="font-wide riso-offset mt-5 text-[11cqw] font-black uppercase leading-[0.9] text-paper">
              THE<br />KOLLECTIVE
            </h1>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xl leading-[1.7] text-muted sm:text-2xl">
              <Strong>THE KOLLECTIVE</Strong> is a global community of creative{" "}
              <Strong ink="text-riso-aqua">artists</Strong>, with the intention of blogging about the
              unique fashion, music, and culture only found in{" "}
              <Strong ink="text-riso-yellow">New York City</Strong>, to the rest of the{" "}
              <Strong ink="text-riso-green">world</Strong>.
            </p>
            <p className="mt-8 text-xl leading-[1.7] text-muted sm:text-2xl">
              We also throw <Strong ink="text-accent">sick</Strong> parties in the NYC area.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link href="/contact" className={btnPrimary}>Get in touch</Link>
              <Link href="/artists" className={btnSecondary}>Meet the crew &rarr;</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// A highlighted word, in paper white or in one of the riso inks.
function Strong({ children, ink = "text-paper" }: { children: React.ReactNode; ink?: string }) {
  return <strong className={`font-medium ${ink}`}>{children}</strong>;
}
