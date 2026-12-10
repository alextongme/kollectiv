import { DemoSignup } from "@/components/demo-signup";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      {/* Newsletter */}
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-[var(--font-heading)] text-xl font-bold uppercase tracking-wide text-white">
              Stay in the loop
            </h3>
            <p className="mt-2 text-[15px] text-[var(--color-text-muted)]">
              Get updates on new posts, events, and mixes.
            </p>
          </div>
          <DemoSignup
            type="email"
            placeholder="your@email.com"
            label="Email address"
            formClassName="flex gap-0"
            inputClassName="w-full rounded-l-full border border-[var(--color-border)] border-r-0 bg-[var(--color-surface-raised)] px-5 py-3 text-sm text-white placeholder-[var(--color-text-faint)] outline-none transition-colors focus:border-[var(--color-accent)] sm:w-64"
            buttonClassName="shrink-0 rounded-r-full bg-[var(--color-accent)] px-6 py-3 font-[var(--font-heading)] text-[13px] font-bold uppercase tracking-wide text-[var(--color-surface)] transition-opacity hover:opacity-80"
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--color-border)]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-5 py-6 sm:flex-row sm:px-8">
          <span className="text-[13px] text-[var(--color-text-faint)]">
            &copy; THE KOLLECTIVE 2016 &mdash; 2026
          </span>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-[var(--color-text-faint)]">
              NYC &bull; By Alex Tong
            </span>
            <a
              href="https://alextong.me/?utm_source=github&utm_medium=bio&utm_campaign=evergreen&utm_content=footer"
              target="_blank"
              rel="noopener noreferrer"
              className="-m-2 block p-2 transition-opacity hover:opacity-80"
              aria-label="Alex Tong"
            >
              <svg className="block h-6 w-6" viewBox="-20 -117 450 450" aria-hidden="true" focusable="false"><path fill="#EF5B2A" fillRule="evenodd" d="M156 4C97 13 35 60 9 115Q1 131 20 127C16 153 20 185 26 202Q29 212 35 212H96Q103 212 103 205C103 178 123 156 149 156C175 156 195 178 195 205Q195 212 202 212H264Q270 212 270 206V168C296 179 334 193 352 191Q356 191 360 186C396 146 413 117 397 84Q388 71 386 82C385 97 375 112 360 116L350 119L335 105V99C335 88 329 80 317 82L311 83L298 71C298 56 301 38 301 33Q301 25 294 29L269 45C229 16 190-1 156 4ZM314 112.5A9.5 9.5 0 1 0 295 112.5A9.5 9.5 0 1 0 314 112.5Z"/></svg>
            </a>
            <a
              href="https://www.linkedin.com/in/alextongme"
              target="_blank"
              rel="noopener noreferrer"
              className="-m-2.5 block p-2.5 text-[var(--color-text-faint)] transition-colors hover:text-white"
              aria-label="LinkedIn"
            >
              <svg className="block h-5 w-5" fill="currentColor" viewBox="-2 -2 28 28" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 4.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a
              href="https://github.com/alextongme"
              target="_blank"
              rel="noopener noreferrer"
              className="-m-2.5 block p-2.5 text-[var(--color-text-faint)] transition-colors hover:text-white"
              aria-label="GitHub"
            >
              <svg className="block h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
