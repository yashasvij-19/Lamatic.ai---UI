import { Info, Plus } from "lucide-react";
import { SectionHeader } from "../ui/section-header";
import { Switch } from "../ui/switch";

export default function InputsSection() {
  return (
    <section>
      <SectionHeader title="Inputs" />

      <div className="space-y-3 rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[13px] text-slate-700">
            JSON Output
            <Info className="h-3.5 w-3.5 text-slate-400" />
          </div>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center gap-1.5 px-3 pb-1 text-[13px] text-slate-700">
          Messages (History)
          <Info className="h-3.5 w-3.5 text-slate-400" />
        </div>

        <div className="px-3 pb-3">
          <button
            type="button"
            className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-300 hover:text-slate-500"
            aria-label="Add message"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
