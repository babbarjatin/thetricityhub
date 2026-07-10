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
        const email = credentials.email as string;
        const password = credentials.password as string;

        const admin = await prisma.admin.findUnique({
          where: {
            email,
          },
        });

        if (!admin) return null;

        if (!admin.active) return null;

        const valid = await bcrypt.compare(
          password,
          admin.password
        );

        if (!valid) return null;

        return {
          id: String(admin.id),
          name: admin.name,
          email: admin.email,
          role: admin.role,
        };
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },
  debug: true,
  secret: process.env.AUTH_SECRET,
});