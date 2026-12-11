"use client";

import { useState } from "react";
import { btnPrimary, field, label, textLink } from "@/lib/ui";

export default function ContactPage() {
  // There is no mailbox behind this portfolio demo. Send answers with that,
  // so no visitor leaves thinking their message went anywhere.
  const [notice, setNotice] = useState(false);

  return (
    <div className="tone-orange min-h-[85vh]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="font-wide text-[12px] font-bold uppercase tracking-wider text-tone">Contact</p>
            <h1 className="font-wide riso-offset mt-4 text-5xl font-black uppercase leading-[0.95] text-paper sm:text-7xl">
              Let&apos;s work.
            </h1>
            <p className="mt-6 text-lg leading-[1.75] text-muted sm:text-xl">
              If you are a producer, unicorn rider, musician, DJ, blogger,
              fashionista, party bringer, space traveler, silver surfer, or all
              of the above and would like to work with us,{" "}
              <strong className="font-medium text-paper">send us a message</strong>.
            </p>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="font-wide text-[11px] font-bold uppercase tracking-wider text-faint">Location</dt>
                <dd className="mt-1 text-[15px] text-muted">New York City</dd>
              </div>
              <div>
                <dt className="font-wide text-[11px] font-bold uppercase tracking-wider text-faint">Social</dt>
                <dd className="mt-2 flex gap-5 text-[15px]">
                  <a href="https://github.com/alextongme" target="_blank" rel="noopener noreferrer" className={textLink}>GitHub</a>
                  <a href="https://open.spotify.com/artist/4lBI0UKOxwdfOk4iORLmBP" target="_blank" rel="noopener noreferrer" className={textLink}>Spotify</a>
                  <a href="https://soundcloud.com/suimamusic" target="_blank" rel="noopener noreferrer" className={textLink}>SoundCloud</a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col justify-center">
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                setNotice(true);
              }}
              className="flex flex-col gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-first" className={label}>First name</label>
                  <input id="contact-first" name="firstName" autoComplete="given-name" required className={field} />
                </div>
                <div>
                  <label htmlFor="contact-last" className={label}>Last name</label>
                  <input id="contact-last" name="lastName" autoComplete="family-name" required className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-email" className={label}>Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required className={field} />
              </div>
              <div>
                <label htmlFor="contact-message" className={label}>Message</label>
                <textarea id="contact-message" name="message" required rows={6} className={`${field} resize-y`} />
              </div>
              <button type="submit" className={`${btnPrimary} self-start`}>
                Send message
              </button>
              {notice && (
                <p role="status" className="-mt-2 text-[13px] leading-snug text-muted">
                  This is a portfolio demo, so messages are not sent.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
