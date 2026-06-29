import { useState } from "react";
import { PROMPT_CARDS } from "../../lib/mock-data";
import { SectionHeader } from "../ui/section-header";
import PromptCard, { AddPromptButton } from "./PromptCard";
import ModelSection from "./ModelSection";
import ToolsSection from "./ToolsSection";
import InputsSection from "./InputsSection";

export default function Sidebar() {
  const [prompts, setPrompts] = useState(
    PROMPT_CARDS.map((p) => ({ ...p }))
  );

  const updatePrompt = (id: string, value: string) => {
    setPrompts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, value } : p))
    );
  };

  return (
    <aside className="flex h-full flex-col overflow-y-auto border-r border-slate-200 bg-white p-4 lg:p-5">
      <section className="mb-5">
        <SectionHeader title="Prompts" actions={<AddPromptButton />} />
        <div className="space-y-3">
          {prompts.map((prompt) => (
            <PromptCard
              key={prompt.id}
              role={prompt.role}
              value={prompt.value}
              placeholder={prompt.placeholder}
              onChange={(value) => updatePrompt(prompt.id, value)}
            />
          ))}
        </div>
      </section>

      <ModelSection />
      <ToolsSection />
      <InputsSection />
    </aside>
  );
}
