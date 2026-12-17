"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState, useEffect, useRef } from "react";
import { btnPrimary, btnSecondary, field, label } from "@/lib/ui";
import { sections, inSection } from "@/lib/sections";
import { DEMO_FULL, TOO_MANY_ATTEMPTS } from "@/lib/sign-in-limit";

const iconLink = "flex h-9 w-9 items-center justify-center text-muted transition-colors hocus:text-paper";

// On alextong.me this app runs in a frame (alextong.me/kollective), and the
// page around it decides where Back goes: the page the visitor came from, or
// alextong.me/work. A click with a modifier key keeps the link's own behaviour
// (a new tab). The message carries no data and the page checks who sent it,
// so any target origin is fine.
function backToSite(event: React.MouseEvent<HTMLAnchorElement>) {
  if (window.parent === window || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  window.parent.postMessage({ type: "portfolio-app:back" }, "*");
}

export function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [showPlayer, setShowPlayer] = useState(false);
  const [playerMounted, setPlayerMounted] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const loginRef = useRef<HTMLDialogElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const isCurrent = (href: string) => inSection(pathname, href);

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", mobileOpen);
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("mobile-menu-open");
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (showPlayer) setPlayerMounted(true);
  }, [showPlayer]);

  // Tap anywhere outside the player minimizes it. Taps inside the SoundCloud
  // iframe never reach this document, so using the player doesn't close it.
  useEffect(() => {
    if (!showPlayer) return;
    function onPointerDown(e: PointerEvent) {
      const target = e.target as Element;
      if (playerRef.current?.contains(target)) return;
      if (target.closest("[data-player-toggle]")) return;
      setShowPlayer(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [showPlayer]);

  // A native modal dialog moves focus in, keeps it there, closes on Escape
  // and hands focus back to the button that opened it.
  function openLogin() {
    setMobileOpen(false);
    loginRef.current?.showModal();
  }

  function closeLogin() {
    loginRef.current?.close();
  }

  async function finishLogin(user: string, pass: string) {
    setLoading(true);
    setLoginError("");
    const result = await signIn("credentials", { username: user, password: pass, redirect: false });
    if (!result?.ok || result.error) {
      // The dialog stays open so the visitor can try again.
      setLoading(false);
      setLoginError(
        result?.error === "CredentialsSignin"
          ? "Wrong username or password."
          : result?.error === TOO_MANY_ATTEMPTS
            ? "Too many tries. Wait a few minutes and try again."
            : result?.error === DEMO_FULL
              ? "The demo is full right now. Please try again later."
              : "Could not log in. Please try again."
      );
      return;
    }
    // Server-rendered pages now show this visitor's own copies.
    router.refresh();
    setLoading(false);
    closeLogin();
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    finishLogin(username, password);
  }

  const togglePlayer = (
    <button
      data-player-toggle
      onClick={() => {
        setShowPlayer((v) => !v);
        setMobileOpen(false);
      }}
      aria-expanded={showPlayer}
      aria-controls="soundcloud-player"
      className={`${iconLink} ${showPlayer ? "!text-accent" : ""}`}
      aria-label="SoundCloud player"
    >
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
    </button>
  );

  const socials = (
    <>
      <a href="https://github.com/alextongme" target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub">
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
      </a>
      <a href="https://open.spotify.com/artist/4lBI0UKOxwdfOk4iORLmBP" target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="Spotify">
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
      </a>
      {togglePlayer}
    </>
  );

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-ink">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <div className="relative z-10 flex items-center">
            <a
              href="https://alextong.me/work"
              target="_top"
              onClick={backToSite}
              className="font-wide -ml-2 flex items-center gap-1.5 px-2 py-2 max-sm:min-h-10 max-sm:min-w-10 max-sm:justify-center text-[11px] font-bold uppercase tracking-wider text-muted transition-colors hocus:text-paper"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
              {/* The arrow alone where the word would push the logo onto two
                  lines: on phones, and on narrow laptops once the section
                  links show. Screen readers still hear where it goes. */}
              <span className="max-sm:sr-only lg:max-[1152px]:sr-only">alextong.me</span>
            </a>
            <span className="mr-3 ml-1 h-4 w-px bg-line" aria-hidden="true" />
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="font-wide text-[17px] font-black uppercase leading-none text-paper [text-shadow:-1.5px_0_0_var(--color-riso-aqua),1.5px_1.5px_0_var(--color-accent)]"
            >
              THE KOLLECTIVE
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden items-center lg:flex">
            {sections.map((link) => {
              const current = isCurrent(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`${link.tone} font-wide relative px-3 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors hocus:text-tone ${
                    current ? "text-paper" : "text-muted"
                  }`}
                >
                  {link.label}
                  {current && <span className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-tone" aria-hidden="true" />}
                </Link>
              );
            })}

            {session && (
              <Link
                href="/account"
                aria-current={pathname.startsWith("/account") ? "page" : undefined}
                className="font-wide relative px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-paper transition-colors hocus:text-accent"
              >
                Account
                {pathname.startsWith("/account") && <span className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-accent" aria-hidden="true" />}
              </Link>
            )}

            <span className="mx-3 h-4 w-px bg-line" aria-hidden="true" />
            <div className="flex items-center">{socials}</div>
            <span className="mx-3 h-4 w-px bg-line" aria-hidden="true" />

            <button
              onClick={() => (session ? signOut() : openLogin())}
              className="font-wide px-2 py-2 text-[11px] font-bold uppercase tracking-wider text-muted transition-colors hocus:text-paper"
            >
              {session ? "Log out" : "Log in"}
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="relative z-10 -mr-2 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Menu"
          >
            <span className={`block h-[2px] w-6 bg-paper transition-transform ${mobileOpen ? "translate-y-[4px] rotate-45" : ""}`} />
            <span className={`block h-[2px] w-6 bg-paper transition-transform ${mobileOpen ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </button>
        </div>

        {/* SoundCloud player: stays mounted once opened so minimizing keeps the music playing */}
        {playerMounted && (
          <div
            id="soundcloud-player"
            ref={playerRef}
            className={`border-t border-line bg-ink ${showPlayer ? "" : "hidden"}`}
          >
            <div className="mx-auto flex max-w-[1400px] items-start gap-2 px-5 py-3 sm:px-8">
              <iframe
                title="SoundCloud player"
                width="100%"
                height="166"
                scrolling="no"
                frameBorder="no"
                allow="autoplay"
                src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/suimamusic&amp;auto_play=false&amp;hide_related=true&amp;show_comments=false&amp;show_user=true&amp;show_reposts=false&amp;visual=false&amp;color=%23FF3EA5"
                className="block min-w-0 flex-1 rounded-sm"
              />
              <button
                onClick={() => setShowPlayer(false)}
                className={`${iconLink} h-10 w-10 shrink-0`}
                aria-label="Minimize player"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="h-16" />

      {/* Mobile fullscreen menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink lg:hidden">
          <div className="h-16 shrink-0" />
          <div className="my-auto flex flex-col items-start px-6 py-8">
            {sections.map((link) => {
              const current = isCurrent(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={current ? "page" : undefined}
                  className={`${link.tone} font-wide py-2.5 text-4xl font-black uppercase transition-colors hocus:text-tone ${
                    current ? "text-tone" : "text-paper"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {session && (
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="font-wide py-2.5 text-4xl font-black uppercase text-paper transition-colors hocus:text-accent"
              >
                Account
              </Link>
            )}

            <div className="-ml-2 mt-10 flex items-center">{socials}</div>

            <button
              onClick={() => {
                setMobileOpen(false);
                if (session) signOut();
                else openLogin();
              }}
              className="font-wide mt-4 py-2.5 text-[12px] font-bold uppercase tracking-wider text-muted hocus:text-paper"
            >
              {session ? "Log out" : "Log in"}
            </button>
          </div>
        </div>
      )}

      {/* Login: the one thing on the site that floats, so the one with a shadow */}
      <dialog
        ref={loginRef}
        aria-labelledby="login-title"
        onClick={(e) => e.target === e.currentTarget && closeLogin()}
        onClose={() => {
          setUsername("");
          setPassword("");
          setLoginError("");
        }}
        className="login m-auto w-[calc(100%-2.5rem)] max-w-sm rounded-sm border border-line bg-raised p-0 text-paper shadow-float"
      >
        <div className="relative p-6 sm:p-8">
          <h2 id="login-title" className="font-wide mb-6 text-xl font-black uppercase">
            Log in
          </h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label htmlFor="login-username" className={label}>Username</label>
              <input
                id="login-username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="login-password" className={label}>Password</label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={field}
              />
            </div>
            {loginError && (
              <p role="alert" className="text-[13px] leading-snug text-danger">
                {loginError}
              </p>
            )}
            <button type="submit" disabled={loading} className={`${btnPrimary} mt-2`}>
              {loading ? "Logging in…" : "Log in"}
            </button>

            <div className="flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-line" />
              <span className="text-[12px] text-faint">or</span>
              <div className="h-px flex-1 bg-line" />
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={() => finishLogin("mikedemo", "demo123")}
              className={btnSecondary}
            >
              Try demo
            </button>
          </form>
          {/* Last in the DOM, so opening the dialog focuses Username first */}
          <button
            onClick={closeLogin}
            className={`${iconLink} absolute right-2 top-2 h-10 w-10`}
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      </dialog>
    </>
  );
}
