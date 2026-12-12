import Link from "next/link";
import { btnPrimary, btnSecondary } from "@/lib/ui";

// An unknown address, or a post or artist this visitor cannot see: demo posts
// are private to the visitor who wrote them and are deleted after a day.
export default function NotFound() {
  return (
    <div className="tone-aqua min-h-[85vh]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-wide text-[12px] font-bold uppercase tracking-wider text-tone">404</p>
        <h1 className="font-wide riso-offset mt-4 text-5xl font-black uppercase leading-[0.95] text-paper sm:text-7xl">
          Not found.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.75] text-muted sm:text-xl">
          There is nothing at this address. Demo posts are seen only by the visitor who wrote them
          and are deleted after a day.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link href="/" className={btnPrimary}>
            Home
          </Link>
          <Link href="/artists" className={btnSecondary}>
            Artists
          </Link>
        </div>
      </div>
    </div>
  );
}
