import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { createUser } from "@/app/api/signup";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      try {
        await createUser({
          googleId: account?.providerAccountId!,
          email: user?.email!,
          name: user?.name,
        });
        return true;
      } catch (err) {
        console.log("Error Creating User: ", err);
        return false;
      }
    },
  },
});

export { handler as GET, handler as POST };
