"use client";
import { useState } from "react";
import { CHANNELS, Channel } from "@/lib/prompts";

export default function WeeklyReviewPage() {
  const [answers, setAnswers] = useState({
    whatHappened: "",
    whatDecided: "",
    whatSurprised: "",
    whatNextWeekDependsOn: "",
  });
  const [contentIdea, setContentIdea] = useState<string | null>(null);
  const [channel, setChannel] = useState<Channel>("instagram");
  const [draft, setDraft] = useState<string | null>(null);
  const [loading, setLoading] = useState<"idea" | "draft" | null>(null);
  const [error, setError] = useState<string | null>(null);

  function update(field: keyof typeof answers, value: string) {
    setAnswers((a) => ({ ...a, [field]: value }));
  }

  async function generateIdea() {
    setLoading("idea");
    setError(null);
    setContentIdea(null);
    setDraft(null);
    try {
      const res = await fetch("/api/weekly-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setContentIdea(data.contentIdea);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(null);
    }
  }

  async function generateDraft() {
    if (!contentIdea) return;
    setLoading("draft");
    setError(null);
    try {
      const res = await fetch("/api/content-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contentIdea, channel }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setDraft(data.draft);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Weekly Review</h1>
        <p className="text-black/70 text-sm mt-1">
          Four questions, once a week. The answers are the raw material —
          you don't invent content ideas, you notice the ones your week
          already handed you.
        </p>
      </div>

      <div className="space-y-4">
        <Field
          label="What happened this week that actually mattered?"
          value={answers.whatHappened}
          onChange={(v) => update("whatHappened", v)}
          required
        />
        <Field
          label="What did you decide, and why?"
          value={answers.whatDecided}
          onChange={(v) => update("whatDecided", v)}
        />
        <Field
          label="What surprised you?"
          value={answers.whatSurprised}
          onChange={(v) => update("whatSurprised", v)}
        />
        <Field
          label="What does next week depend on?"
          value={answers.whatNextWeekDependsOn}
          onChange={(v) => update("whatNextWeekDependsOn", v)}
        />
        <button
          onClick={generateIdea}
          disabled={!answers.whatHappened || loading === "idea"}
          className="bg-ink text-white rounded-md px-4 py-2 text-sm disabled:opacity-40"
        >
          {loading === "idea" ? "Thinking..." : "Get a content idea"}
        </button>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      {contentIdea && (
        <div className="space-y-4 border-t border-black/10 pt-6">
          <div>
            <h2 className="font-medium mb-2">This week's content idea</h2>
            <p className="whitespace-pre-wrap text-sm bg-white border border-black/10 rounded-md p-4">
              {contentIdea}
            </p>
          </div>

          <div className="flex items-end gap-3">
            <div>
              <label className="block text-sm text-black/60 mb-1">Draft it for</label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as Channel)}
                className="border border-black/20 rounded-md px-3 py-2 text-sm"
              >
                {CHANNELS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={generateDraft}
              disabled={loading === "draft"}
              className="bg-ink text-white rounded-md px-4 py-2 text-sm disabled:opacity-40"
            >
              {loading === "draft" ? "Drafting..." : "Draft it"}
            </button>
          </div>

          {draft && (
            <p className="whitespace-pre-wrap text-sm bg-white border border-black/10 rounded-md p-4">
              {draft}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">
        {label} {required && <span className="text-black/40">(required)</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full border border-black/20 rounded-md px-3 py-2 text-sm"
      />
    </div>
  );
}
