import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { cloneSeedArtist, sandboxExpiry, SANDBOX_HOURS } from "./sandbox";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        const artist = await prisma.artist.findUnique({
          where: { username: credentials.username },
        });

        if (!artist) return null;

        const valid = await bcrypt.compare(
          credentials.password,
          artist.password
        );
        if (!valid) return null;

        // A seed account is never signed into: this visitor gets a private copy.
        const isSeed = !artist.sandbox;
        const me = isSeed ? await cloneSeedArtist(artist) : artist;

        const user = {
          id: String(me.id),
          name: me.username,
          email: me.email,
          sandbox: me.sandbox,
          originId: isSeed ? artist.id : null,
          // The sign-in ends when its sandbox can be deleted, never later.
          expiresAt: sandboxExpiry(me.createdAt),
        };
        return user;
      },
    }),
  ],
  // Matches how long a sandbox lives before it is deleted.
  session: { strategy: "jwt", maxAge: SANDBOX_HOURS * 60 * 60 },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.artistId = Number(user.id);
        token.username = user.name;
        token.sandbox = (user as any).sandbox;
        token.originId = (user as any).originId;
        token.expiresAt = (user as any).expiresAt;
      }
      // NextAuth re-issues the token with a fresh maxAge on every session check,
      // so a visitor who keeps coming back would stay signed in to a sandbox that
      // has been deleted. Throwing here makes NextAuth clear the cookie and answer
      // with no session. A token without an expiry predates this check, so it ends too.
      if (typeof token.expiresAt !== "number" || Date.now() >= token.expiresAt) {
        throw new Error("This demo sign-in has outlived its sandbox");
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).artistId = token.artistId;
        (session.user as any).username = token.username;
        (session.user as any).sandbox = token.sandbox;
        (session.user as any).originId = token.originId;
      }
      return session;
    },
  },
  pages: {
    signIn: "/",
  },
};
