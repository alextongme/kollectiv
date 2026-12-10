// Shared class lists, so every button, field and label looks the same.

const btn =
  "inline-flex items-center justify-center rounded-sm px-6 py-3 font-wide text-[12px] font-extrabold uppercase tracking-wider transition-colors disabled:opacity-50";

/** The one accent button on a screen. */
export const btnPrimary = `${btn} bg-accent text-ink hocus:bg-accent-hover`;

/** Every other button. */
export const btnSecondary = `${btn} border border-line text-paper hocus:border-paper`;

export const field =
  "w-full rounded-sm border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-faint transition-[border-color,box-shadow]";

export const label =
  "mb-2 block font-wide text-[11px] font-bold uppercase tracking-wider text-muted";

/** A text link in body copy or a row of small links. */
export const textLink =
  "text-muted underline decoration-line underline-offset-4 transition-colors hocus:text-paper hocus:decoration-paper";
