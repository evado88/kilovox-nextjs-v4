
export default function AwardChips(){
  const chips = ["ESG-native", "MRV-ready", "Edge + Cloud", "Human-in-the-loop", "Zero-trust"];
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {chips.map(c => (
        <span key={c} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">{c}</span>
      ))}
    </div>
  );
}
