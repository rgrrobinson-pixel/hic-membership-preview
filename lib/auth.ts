// Placeholder auth for the rebuild pilot. No password check, no real session
// store — just a signed cookie holding the member's email, so /account,
// /brain, /modules, and /weekly-review can be gated and can look up the
// right member's Brain in Sanity. Swap for a real provider (Clerk, NextAuth,
// Supabase Auth) before this carries real member data at scale.

import { cookies } from "next/headers";

const COOKIE_NAME = "hic_member_email";

export function getCurrentMemberEmail(): string | null {
  return cookies().get(COOKIE_NAME)?.value ?? null;
}

export function setSessionCookieName() {
  return COOKIE_NAME;
}
