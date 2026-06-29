import type { ReactNode } from "react";
import type { Editor } from "@tiptap/react";
import {
  Bold,
  Braces,
  ChevronDown,
  Code2,
  Eraser,
  Italic,
  List,
  ListOrdered,
  Sparkles,
  Strikethrough,
  Underline,
} from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

interface Props {
  editor: Editor;
}

function ToolbarIcon({
  active,
  onClick,
  children,
  label,
}: {
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
  label: string;
}) {
  return (
    <Button
      type="button"
      variant="toolbar"
      size="icon"
      aria-label={label}
      className={cn(active && "border-slate-400 bg-slate-100 text-slate-900")}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

export default function EditorToolbar({ editor }: Props) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-3 py-2 lg:px-4 lg:py-2.5">
      <div className="flex items-center gap-1">
        <ToolbarIcon
          label="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
        <ToolbarIcon
          label="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
        <ToolbarIcon
          label="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <Underline className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
        <ToolbarIcon
          label="Strikethrough"
          active={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
        <ToolbarIcon
          label="Ordered list"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
        <ToolbarIcon
          label="Bullet list"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
        <ToolbarIcon
          label="Code block"
          active={editor.isActive("codeBlock")}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        >
          <Code2 className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
        <ToolbarIcon
          label="Clear formatting"
          onClick={() =>
            editor.chain().focus().clearNodes().unsetAllMarks().run()
          }
        >
          <Eraser className="h-4 w-4" strokeWidth={1.75} />
        </ToolbarIcon>
      </div>

      <div className="mx-2 hidden h-5 w-px bg-slate-200 sm:block" />

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-8 rounded-full border-slate-200 px-3 text-xs font-medium text-slate-700"
        onClick={() => editor.commands.insertVariable("variable")}
      >
        <Braces className="h-3.5 w-3.5" />
        Insert Variable
      </Button>

      <div className="flex-1" />

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-8 gap-1.5 rounded-full border-slate-200 px-3 text-xs font-medium text-slate-700"
      >
        <Sparkles className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
        AI Assistant
        <ChevronDown className="h-3 w-3 text-slate-400" />
        <kbd className="ml-1 hidden rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 lg:inline">
          ⌘ + K
        </kbd>
      </Button>
    </div>
  );
}
