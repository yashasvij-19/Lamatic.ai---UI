import { Grid2x2, Plus } from "lucide-react";
import { SectionHeader } from "../ui/section-header";
import { Button } from "../ui/button";

export default function ToolsSection() {
  return (
    <section className="mb-5">
      <SectionHeader
        title="Tools"
        actions={
          <>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400">
              <Grid2x2 className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </>
        }
      />

      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-6 text-center text-xs leading-relaxed text-slate-400">
        Create or Select a tool from Library to continue
      </div>
    </section>
  );
}
