import type { ReactNode } from "react";
import type { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { Check, Lightbulb, RefreshCw, X } from "lucide-react";
import { cn } from "../../lib/utils";

interface Props {
  editor: Editor;
}

function isInAddedDiff(editor: Editor) {
  const { $from } = editor.state.selection;
  for (let depth = $from.depth; depth > 0; depth--) {
    const node = $from.node(depth);
    if (node.type.name === "diffBlock" && node.attrs.variant === "added") {
      return true;
    }
  }
  return false;
}

export default function DiffBubbleMenu({ editor }: Props) {
  const acceptSuggestion = () => {
    const { state } = editor;
    const { $from } = state.selection;

    for (let depth = $from.depth; depth > 0; depth--) {
      const node = $from.node(depth);
      if (node.type.name === "diffBlock" && node.attrs.variant === "added") {
        const pos = $from.before(depth);
        editor
          .chain()
          .focus()
          .deleteRange({ from: pos, to: pos + node.nodeSize })
          .insertContentAt(pos, node.content.toJSON())
          .run();
        return;
      }
    }
  };

  const rejectSuggestion = () => {
    const { state } = editor;
    const { $from } = state.selection;

    for (let depth = $from.depth; depth > 0; depth--) {
      const node = $from.node(depth);
      if (node.type.name === "diffBlock" && node.attrs.variant === "added") {
        const pos = $from.before(depth);
        editor
          .chain()
          .focus()
          .deleteRange({ from: pos, to: pos + node.nodeSize })
          .run();
        return;
      }
    }
  };

  const tryAgain = () => {
    editor
      .chain()
      .focus()
      .insertContent(
        "<p><em>Regenerating…</em> Consider adding examples and enum constraints.</p>"
      )
      .run();
  };

  return (
    <BubbleMenu
      editor={editor}
      shouldShow={() => isInAddedDiff(editor)}
      className="flex items-center gap-0.5 rounded-full border border-slate-200 bg-white px-1.5 py-1 shadow-lg"
    >
      <BubbleButton
        className="text-emerald-600 hover:bg-emerald-50"
        onClick={acceptSuggestion}
      >
        <Check className="h-3.5 w-3.5" />
        Accept
      </BubbleButton>
      <BubbleButton
        className="text-red-500 hover:bg-red-50"
        onClick={rejectSuggestion}
      >
        <X className="h-3.5 w-3.5" />
        Reject
      </BubbleButton>
      <BubbleButton
        className="text-blue-600 hover:bg-blue-50"
        onClick={tryAgain}
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Try again
      </BubbleButton>
      <button
        type="button"
        className="rounded-full p-2 text-amber-500 hover:bg-amber-50"
        aria-label="Suggestion hint"
      >
        <Lightbulb className="h-3.5 w-3.5" />
      </button>
    </BubbleMenu>
  );
}

function BubbleButton({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
        className
      )}
    >
      {children}
    </button>
  );
}
