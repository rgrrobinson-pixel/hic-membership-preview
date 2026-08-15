import { NextRequest, NextResponse } from "next/server";

// Placeholder sign-in: no password, just records the email in a cookie.
// Good enough to keep testing/demoing with. Replace before real members
// rely on this to protect anything sensitive.
export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Enter a real-looking email." }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set("hic_member_email", email, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("hic_member_email");
  return res;
}
