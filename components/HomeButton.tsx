"use client";

import { useRouter } from "next/navigation";

export default function HomeButton() {
  const router = useRouter();

  return (
    <nav
      onClick={() => router.push("/")}
      className="text-xl text-orange-500 font-bold px-2 hover:cursor-pointer"
    >
      Reddit
    </nav>
  );
}