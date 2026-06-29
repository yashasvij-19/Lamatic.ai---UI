import { OUTPUT_STATS } from "../../lib/mock-data";

export default function OutputStats() {
  return (
    <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
      <span>Input Tokens: {OUTPUT_STATS.inputTokens}</span>
      <span className="text-slate-300">·</span>
      <span>Output Tokens: {OUTPUT_STATS.outputTokens}</span>
      <span className="text-slate-300">·</span>
      <span>Total Cost: {OUTPUT_STATS.totalCost}</span>
    </div>
  );
}
