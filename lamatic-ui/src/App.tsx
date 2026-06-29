import { useState } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import PromptEditor from "./components/editor/PromptEditor";
import OutputPanel from "./components/output/OutputPanel";

export default function App() {
  const [content, setContent] = useState("");

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50 lg:grid lg:grid-cols-[minmax(240px,280px)_1fr] xl:grid-cols-[minmax(260px,300px)_1fr_minmax(300px,380px)]">
      <Sidebar />

      <main className="flex min-h-0 min-w-0 flex-1 flex-col border-slate-200 bg-white lg:border-x">
        <PromptEditor onChange={setContent} />
      </main>

      <div className="h-72 shrink-0 border-t border-slate-200 lg:h-full lg:min-h-0 lg:border-t-0 xl:block">
        <OutputPanel content={content} />
      </div>
    </div>
  );
}
