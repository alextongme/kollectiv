"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  if (status === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p role="status" className="text-muted">Loading…</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted">Log in to see your account.</p>
      </div>
    );
  }

  const links = [
    { href: "/account/profile", label: "Artist Profile" },
    { href: "/account/posts", label: "Blog Posts" },
    { href: "/account/posts/new", label: "New Post" },
  ];

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row">
      <nav aria-label="Account" className="flex shrink-0 flex-wrap gap-2 md:w-48 md:flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`font-wide whitespace-nowrap rounded-sm border px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
              pathname === link.href
                ? "border-accent text-accent"
                : "border-line text-muted hocus:border-paper hocus:text-paper"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="min-h-[500px] min-w-0 flex-1 overflow-y-auto rounded-sm border border-line bg-raised">
        {children}
      </div>
    </div>
  );
}
