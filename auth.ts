import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { prisma } from "@/lib/db/client";
import { credentialsSchema } from "@/lib/validation/auth";
import { authSecret } from "@/lib/auth/secret";
import { consumeAuthAttempt } from "@/lib/auth/throttle";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: authSecret,
  useSecureCookies: process.env.NODE_ENV === "production",
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(input) {
        const parsed = credentialsSchema.safeParse(input);
        if (!parsed.success) return null;
        if (
          !(await consumeAuthAttempt(
            prisma,
            authSecret,
            "login",
            parsed.data.email,
            10,
            15 * 60_000,
          ))
        ) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
          select: { id: true, name: true, email: true, passwordHash: true },
        });
        if (!user?.passwordHash || !user.email) return null;
        if (!(await compare(parsed.data.password, user.passwordHash)))
          return null;
        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) token.id = user.id;
      return token;
    },
    session({ session, token }) {
      if (session.user && typeof token.id === "string")
        session.user.id = token.id;
      return session;
    },
  },
});
