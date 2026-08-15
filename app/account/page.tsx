import { redirect } from "next/navigation";
import { getCurrentMemberEmail } from "@/lib/auth";
import SignOutButton from "./sign-out-button";

export default function AccountPage() {
  const email = getCurrentMemberEmail();
  if (!email) redirect("/sign-in");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Account</h1>
      <p className="text-black/70">Signed in as {email}.</p>
      <SignOutButton />
      <p className="text-sm text-black/50">
        Founding cohort: 30 members, single soft intake, December 2026.
        Membership term: 12 months from purchase.
      </p>
    </div>
  );
}
