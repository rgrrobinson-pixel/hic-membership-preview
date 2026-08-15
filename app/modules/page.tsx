const MODULES = [
  { name: "Business Brain", note: "Foundational — every other project depends on this." },
  { name: "First Brain-Powered Assistant", note: "Foundational." },
  { name: "Next Year's Business Plan", note: "Universal core." },
  { name: "Quote and Pricing System", note: "Optional launch-wave project." },
  { name: "Marketing Rhythm", note: "Optional launch-wave project — includes Weekly Review + content-draft tool." },
  { name: "Website Rebuild / Optimisation", note: "Optional launch-wave project." },
];

export default function ModulesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Modules</h1>
      <p className="text-black/70 text-sm">
        Placeholder list carried over from the rebuild, reflecting the
        launch-wave projects named in Doc 50. Full 13-project menu to be
        confirmed against the live Registry before this ships to real members.
      </p>
      <ul className="divide-y divide-black/10 border border-black/10 rounded-md">
        {MODULES.map((m) => (
          <li key={m.name} className="px-4 py-3">
            <p className="font-medium">{m.name}</p>
            <p className="text-sm text-black/60">{m.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
