import { ChevronDown } from "lucide-react";
import { DOCUMENTATION, EXAMPLES } from "../../lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export default function EditorBottomTabs() {
  return (
    <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 lg:px-6">
      <Tabs defaultValue="documentation">
        <div className="flex items-center justify-between">
          <TabsList className="border-b border-slate-100 w-auto">
            <TabsTrigger value="documentation" className="text-xs">
              Documentation
            </TabsTrigger>
            <TabsTrigger value="examples" className="text-xs">
              Examples
            </TabsTrigger>
          </TabsList>
          <button
            type="button"
            className="rounded p-1 text-slate-400 hover:bg-slate-100"
            aria-label="Collapse panel"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        <TabsContent value="documentation" className="mt-2 max-h-24 overflow-y-auto text-xs">
          {DOCUMENTATION}
        </TabsContent>
        <TabsContent value="examples" className="mt-2 max-h-24 overflow-y-auto text-xs">
          {EXAMPLES}
        </TabsContent>
      </Tabs>
    </div>
  );
}
