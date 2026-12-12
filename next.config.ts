import type { NextConfig } from "next";
import { IMAGE_HOSTS } from "./lib/image-hosts";

// Sent with every response. There is no full Content-Security-Policy: Next's
// inline scripts would need a nonce on every page.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    // Only this site and alextong.me, which shows the app full-window in a
    // frame, may frame it. X-Frame-Options cannot name another site, so it is not sent.
    value: "frame-ancestors 'self' https://alextong.me; base-uri 'self'; object-src 'none'",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
