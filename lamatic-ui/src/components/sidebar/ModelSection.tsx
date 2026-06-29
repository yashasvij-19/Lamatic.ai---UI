import { useState } from "react";
import { Grid2x2, Plus, RefreshCw, SlidersHorizontal } from "lucide-react";
import { SectionHeader } from "../ui/section-header";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export default function ModelSection() {
  const [tab, setTab] = useState("config");

  return (
    <section className="mb-5">
      <SectionHeader
        title="Model"
        actions={
          <>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400">
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400">
              <Grid2x2 className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </>
        }
      />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="mb-3 border-b border-slate-100 w-full justify-start pb-0">
          <TabsTrigger value="config" className="text-xs">
            Config
          </TabsTrigger>
          <TabsTrigger value="logic" className="text-xs">
            Logic
          </TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="mt-0">
          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-900 text-[9px] font-bold text-white">
                L
              </div>
              <Select defaultValue="lamatic">
                <SelectTrigger className="h-7 flex-1 border-0 px-1 shadow-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lamatic">LAMATIC</SelectItem>
                  <SelectItem value="openai">OpenAI</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-1 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5">
              <Select defaultValue="gpt-4o-mini">
                <SelectTrigger className="h-7 flex-1 border-0 px-1 shadow-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4o-mini">gpt-4o-mini</SelectItem>
                  <SelectItem value="gpt-4o">gpt-4o</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0 text-slate-400">
                <Plus className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0 text-slate-400">
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="logic" className="mt-0 text-xs text-slate-500">
          Configure conditional model routing and fallback logic.
        </TabsContent>
      </Tabs>
    </section>
  );
}
