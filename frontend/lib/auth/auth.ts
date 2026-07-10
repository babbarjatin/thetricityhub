import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),

  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email as string,
          },
        });

        if (!user) return null;

        if (!user.password) return null;

        const valid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!valid) return null;

        return user;
      },
    }),
  ],

  callbacks: {

    async authorized({ auth, request }) {

    const pathname = request.nextUrl.pathname;

    if (pathname.startsWith("/admin")) {

      return auth?.user?.role === "ADMIN";

    }

    if (pathname.startsWith("/owner")) {

      return auth?.user?.role === "OWNER";

    }

    return true;

  },
    async jwt({ token, user }) {

      if (user) {

        token.role = user.role;

        token.id = user.id;

      }

      return token;

    },

    async session({ session, token }) {

      session.user.id = token.id as string;

      session.user.role = token.role as string;

      return session;

    },

  },

  secret: process.env.AUTH_SECRET,
});