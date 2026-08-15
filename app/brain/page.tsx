"use client";
import { useEffect, useState } from "react";

export default function BrainPage() {
  const [brainText, setBrainText] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/brain")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.brain) {
          setBrainText(data.brain.brainText || "");
          setBusinessName(data.brain.businessName || "");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    setStatus("Saving...");
    const res = await fetch("/api/brain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ brainText, businessName }),
    });
    setStatus(res.ok ? "Saved." : "Couldn't save — try again.");
  }

  if (loading) return <p className="text-black/50">Loading...</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Your Brain</h1>
      <p className="text-black/70 text-sm leading-relaxed">
        Paste your Business Brain here. This is what the Weekly Review and
        content-draft tool read before they suggest or write anything —
        they never invent facts about your business that aren't in here.
      </p>
      <input
        placeholder="Business name"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        className="w-full border border-black/20 rounded-md px-3 py-2 text-sm"
      />
      <textarea
        placeholder="Paste your Brain here..."
        value={brainText}
        onChange={(e) => setBrainText(e.target.value)}
        rows={16}
        className="w-full border border-black/20 rounded-md px-3 py-2 text-sm font-mono"
      />
      <button onClick={save} className="bg-ink text-white rounded-md px-4 py-2 text-sm">
        Save
      </button>
      {status && <p className="text-sm text-black/60">{status}</p>}
    </div>
  );
}
