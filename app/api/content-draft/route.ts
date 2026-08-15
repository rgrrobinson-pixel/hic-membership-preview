import { NextRequest, NextResponse } from "next/server";
import { getCurrentMemberEmail } from "@/lib/auth";
import { getMemberBrain } from "@/lib/brain";
import { callModel } from "@/lib/ai";
import { CHANNEL_DRAFT_SYSTEM_PROMPT, CHANNELS, Channel } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  const email = getCurrentMemberEmail();
  if (!email) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const body = await req.json();
  const { contentIdea, channel } = body as { contentIdea: string; channel: Channel };

  if (!contentIdea || !channel) {
    return NextResponse.json(
      { error: "Need a content idea and a channel to draft for." },
      { status: 400 }
    );
  }
  if (!CHANNELS.some((c) => c.id === channel)) {
    return NextResponse.json({ error: "Unknown channel." }, { status: 400 });
  }

  const brain = await getMemberBrain(email);
  if (!brain) {
    return NextResponse.json(
      { error: "No Brain found for this account yet. Add yours on the Brain page first." },
      { status: 400 }
    );
  }

  const userPrompt = `
MEMBER'S BUSINESS BRAIN:
${brain.brainText}

APPROVED CONTENT IDEA:
${contentIdea}

REQUESTED CHANNEL: ${channel}

Draft this for the requested channel, per your instructions.
`.trim();

  const draft = await callModel({
    system: CHANNEL_DRAFT_SYSTEM_PROMPT,
    user: userPrompt,
  });

  return NextResponse.json({ draft });
}
