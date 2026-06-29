import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import { DiffBlock } from "../../extensions/DiffBlock";
import { VariableChip } from "../../extensions/VariableChip";
import { EDITOR_INITIAL_CONTENT } from "../../lib/mock-data";
import EditorToolbar from "./EditorToolbar";
import DiffBubbleMenu from "./DiffBubbleMenu";
import EditorBottomTabs from "./EditorBottomTabs";

interface Props {
  onChange: (value: string) => void;
}

export default function PromptEditor({ onChange }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      DiffBlock,
      VariableChip,
      Placeholder.configure({
        placeholder: "Start writing your prompt…",
      }),
    ],
    content: EDITOR_INITIAL_CONTENT,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <EditorToolbar editor={editor} />

      <div className="relative min-h-0 flex-1 overflow-y-auto px-4 py-5 lg:px-8 lg:py-6">
        <EditorContent editor={editor} className="editor-content mx-auto max-w-4xl" />
        <DiffBubbleMenu editor={editor} />
      </div>

      <EditorBottomTabs />
    </div>
  );
}
