import { withAuth } from "next-auth/middleware";
import { redirect } from "next/navigation";

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      const pathname = req.nextUrl.pathname;

      if (!!token && pathname === "/") {
        return true;
      }

      return !!token;
    },
  },
  pages: {
    signIn: "/",
  },
});

export const config = {
  matcher: ["/((?!api/auth|_next|favicon.ico).*)"],
};
