import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { cloneSeedArtist, SANDBOX_HOURS } from "./sandbox";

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
