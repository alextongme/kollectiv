// What this app adds to NextAuth's user, session and token, so the code that
// reads them needs no `as any`. Every sign-in is a sandboxed copy (lib/sandbox.ts).
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  /** What `authorize` in lib/auth.ts returns. */
  interface User {
    sandbox?: string | null;
    originId?: number | null;
    /** When the sandbox may be deleted, in ms since the epoch; the sign-in ends then. */
    expiresAt?: number;
  }

  interface Session {
    user: DefaultSession["user"] & {
      artistId?: number;
      username?: string | null;
      sandbox?: string | null;
      originId?: number | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    artistId?: number;
    username?: string | null;
    sandbox?: string | null;
    originId?: number | null;
    expiresAt?: number;
  }
}
