"use client";

import { signIn } from "next-auth/react";

export default function Home() {
  return (
    <div className="w-screen h-screen flex items-center justify-center text-black bg-white">
      <button onClick={() => signIn("google")}>Login with Google</button>
    </div>
  );
}
