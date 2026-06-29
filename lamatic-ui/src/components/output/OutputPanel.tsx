import { MOCK_NODE_INPUT, RAW_LLM_OUTPUT } from "../../lib/mock-data";
import OutputStats from "./OutputStats";
import MonacoJsonPanel from "./MonacoJsonPanel";

interface Props {
  content: string;
}

export default function OutputPanel({ content }: Props) {
  const nodeInput = {
    ...MOCK_NODE_INPUT,
    input: {
      ...MOCK_NODE_INPUT.input,
      prompts: MOCK_NODE_INPUT.input.prompts.map((p, i) =>
        i === 1 ? { ...p, content: content.replace(/<[^>]+>/g, "").slice(0, 80) || p.content } : p
      ),
    },
  };

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden border-l border-slate-200 bg-white p-4 lg:p-5">
      <h2 className="mb-3 text-lg font-semibold text-slate-900">Test Output</h2>

      <OutputStats />

      <div className="mb-3 max-h-24 shrink-0 overflow-auto rounded-md border border-slate-200 bg-[#faf8f6] px-3 py-2">
        <p className="break-all font-mono text-[11px] leading-relaxed text-[#7c2d12]/80">
          {RAW_LLM_OUTPUT}
        </p>
      </div>

      <div className="min-h-0 flex-1">
        <MonacoJsonPanel value={nodeInput} />
      </div>
    </aside>
  );
}
