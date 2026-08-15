import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">
        You are still Human in Command.
      </h1>
      <p className="text-black/70 leading-relaxed">
        HIC Membership is a working system, not a template library. Two AI
        reviewers help draft and check your work at AI speed. You decide
        what's real.
      </p>
      <div className="flex gap-4">
        <Link href="/sign-in" className="px-4 py-2 bg-ink text-white rounded-md text-sm">
          Sign in
        </Link>
        <Link href="/modules" className="px-4 py-2 border border-black/20 rounded-md text-sm">
          See the modules
        </Link>
      </div>
    </div>
  );
}
