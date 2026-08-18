import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentMemberEmail } from "@/lib/auth";
import SignOutButton from "./sign-out-button";

export default function AccountPage() {
  const email = getCurrentMemberEmail();
  if (!email) redirect("/sign-in");

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Account</h1>
        <p className="text-black/70">Signed in as {email}.</p>
        <SignOutButton />
      </div>

      <div className="border-t border-black/10 pt-6 space-y-3">
        <h2 className="font-medium">Where to start</h2>
        <div className="grid gap-3">
          <Link
            href="/brain"
            className="block border border-black/10 rounded-md px-4 py-3 hover:border-black/30"
          >
            <p className="font-medium text-sm">1. Add your Business Brain</p>
            <p className="text-sm text-black/60">
              Paste it in first — everything else reads from this and won't
              invent facts about your business that aren't here.
            </p>
          </Link>
          <Link
            href="/weekly-review"
            className="block border border-black/10 rounded-md px-4 py-3 hover:border-black/30"
          >
            <p className="font-medium text-sm">2. Try the Weekly Review</p>
            <p className="text-sm text-black/60">
              Four questions about your actual week, turned into one honest
              content idea and a draft.
            </p>
          </Link>
          <Link
            href="/modules"
            className="block border border-black/10 rounded-md px-4 py-3 hover:border-black/30"
          >
            <p className="font-medium text-sm">See all modules</p>
            <p className="text-sm text-black/60">
              The full project menu — what&apos;s live now and what&apos;s
              still coming.
            </p>
          </Link>
        </div>
      </div>

      <p className="text-sm text-black/50 border-t border-black/10 pt-4">
        Founding cohort: 30 members, single soft intake, December 2026.
        Membership term: 12 months from purchase.
      </p>
    </div>
  );
}
