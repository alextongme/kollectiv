// The remote hosts the image optimizer fetches from: the seed artists' photos
// and the YouTube thumbnails. next.config.ts gives this list to next/image, so
// the optimizer cannot be used to fetch from anywhere else.
export const IMAGE_HOSTS = ["images.unsplash.com", "i.scdn.co", "i.ytimg.com"];

/**
 * True when next/image may optimize `src`: a path on this site or an https URL
 * on a listed host. A photo link a visitor saved from any other host is shown
 * as it is (`unoptimized`), straight from that host.
 */
export function canOptimize(src: string): boolean {
  if (src.startsWith("/")) return !src.startsWith("//");
  try {
    const url = new URL(src);
    return url.protocol === "https:" && IMAGE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}
