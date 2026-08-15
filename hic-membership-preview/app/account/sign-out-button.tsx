"use client";
import { useRouter } from "next/navigation";

export default function SignOutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await fetch("/api/sign-in", { method: "DELETE" });
        router.push("/");
        router.refresh();
      }}
      className="text-sm border border-black/20 rounded-md px-3 py-1.5"
    >
      Sign out
    </button>
  );
}
