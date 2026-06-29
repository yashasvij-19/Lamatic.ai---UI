import { useEffect, useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import { cn } from "../../lib/utils";

interface Props {
  value: object;
  className?: string;
}

export default function MonacoJsonPanel({ value, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(280);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      setHeight(Math.max(entry.contentRect.height, 200));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "h-full min-h-[240px] overflow-hidden rounded-lg border border-slate-200 bg-white",
        className
      )}
    >
      <Editor
        height={height}
        defaultLanguage="json"
        value={JSON.stringify(value, null, 2)}
        theme="vs"
        options={{
          readOnly: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          fontSize: 12,
          lineNumbers: "on",
          renderLineHighlight: "none",
          padding: { top: 12, bottom: 12 },
          scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8,
          },
          wordWrap: "on",
        }}
      />
    </div>
  );
}
