// Thin wrapper around the Vercel AI Gateway's OpenAI-compatible chat
// completions endpoint. Kept dependency-free (plain fetch) so it's easy to
// swap providers later. Reconstructed for this rebuild — the original
// integration details weren't recoverable, so treat the exact endpoint/model
// as a reasonable default to verify against Roger's actual AI Gateway setup,
// not an assumed match to the original.

const GATEWAY_URL = "https://ai-gateway.vercel.sh/v1/chat/completions";

export async function callModel(params: {
  system: string;
  user: string;
  maxTokens?: number;
}): Promise<string> {
  const apiKey = process.env.AI_GATEWAY_API_KEY;
  const model = process.env.AI_GATEWAY_MODEL || "anthropic/claude-sonnet-4-5";

  if (!apiKey) {
    throw new Error(
      "AI_GATEWAY_API_KEY is not set. Add it in Vercel project settings before this route will work."
    );
  }

  const res = await fetch(GATEWAY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: params.maxTokens ?? 700,
      messages: [
        { role: "system", content: params.system },
        { role: "user", content: params.user },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`AI Gateway error ${res.status}: ${text}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}
