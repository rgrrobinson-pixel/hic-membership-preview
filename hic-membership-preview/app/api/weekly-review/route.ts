import { NextRequest, NextResponse } from "next/server";
import { getCurrentMemberEmail } from "@/lib/auth";
import { getMemberBrain, saveWeeklyReview } from "@/lib/brain";
import { callModel } from "@/lib/ai";
import { CONTENT_IDEA_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  const email = getCurrentMemberEmail();
  if (!email) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const body = await req.json();
  const { whatHappened, whatDecided, whatSurprised, whatNextWeekDependsOn } = body;

  if (!whatHappened) {
    return NextResponse.json(
      { error: "Tell us what happened this week — that's the seed." },
      { status: 400 }
    );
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

THIS WEEK'S ANSWERS:
1. What happened this week that actually mattered: ${whatHappened}
2. What did you decide, and why: ${whatDecided || "(not answered)"}
3. What surprised you: ${whatSurprised || "(not answered)"}
4. What does next week depend on: ${whatNextWeekDependsOn || "(not answered)"}

Give one concrete content idea from this week's answers, per your instructions.
`.trim();

  const contentIdea = await callModel({
    system: CONTENT_IDEA_SYSTEM_PROMPT,
    user: userPrompt,
  });

  await saveWeeklyReview({
    email,
    weekOf: new Date().toISOString().slice(0, 10),
    whatHappened,
    whatDecided,
    whatSurprised,
    whatNextWeekDependsOn,
    contentIdea,
  });

  return NextResponse.json({ contentIdea });
}
