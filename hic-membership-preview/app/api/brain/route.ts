import { NextRequest, NextResponse } from "next/server";
import { getCurrentMemberEmail } from "@/lib/auth";
import { getMemberBrain, saveMemberBrain } from "@/lib/brain";

export async function GET() {
  const email = getCurrentMemberEmail();
  if (!email) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const brain = await getMemberBrain(email);
  return NextResponse.json({ brain });
}

export async function POST(req: NextRequest) {
  const email = getCurrentMemberEmail();
  if (!email) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { brainText, businessName } = await req.json();
  if (!brainText) return NextResponse.json({ error: "Brain text is empty." }, { status: 400 });
  const saved = await saveMemberBrain(email, brainText, businessName);
  return NextResponse.json({ ok: true, saved });
}
