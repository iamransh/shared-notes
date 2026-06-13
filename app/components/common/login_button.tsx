"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginButton() {
  const { data: session } = useSession();

  const router = useRouter();

  useEffect(() => {
    if (session?.accessToken) {
      router.replace("/notes");
    }
  }, [session, router]);

  return (
    <button
      className="border border-b p-2.5 rounded-md"
      onClick={() => signIn("google")}
    >
      Login with Google
    </button>
  );
}
