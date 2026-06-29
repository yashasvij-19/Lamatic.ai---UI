import { GripVertical, Minus, Plus } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { cn } from "../../lib/utils";

interface PromptCardProps {
  role: string;
  value: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export default function PromptCard({
  role,
  value,
  placeholder,
  onChange,
  className,
}: PromptCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
        className
      )}
    >
      <div className="flex items-center gap-1 border-b border-slate-100 px-2 py-1.5">
        <button
          type="button"
          className="cursor-grab text-slate-300 hover:text-slate-400"
          aria-label="Drag handle"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <Select defaultValue={role.toLowerCase()}>
          <SelectTrigger className="h-7 flex-1 border-0 bg-transparent px-1 shadow-none focus:ring-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="system">System</SelectItem>
            <SelectItem value="user">User</SelectItem>
            <SelectItem value="assistant">Assistant</SelectItem>
          </SelectContent>
        </Select>

        <button
          type="button"
          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          aria-label="Remove prompt"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>

      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        rows={3}
        className="w-full resize-none border-0 bg-transparent px-3 py-2.5 text-[13px] leading-relaxed text-slate-700 placeholder:text-slate-400 outline-none"
      />
    </div>
  );
}

export function AddPromptButton() {
  return (
    <button
      type="button"
      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
      aria-label="Add prompt"
    >
      <Plus className="h-4 w-4" />
    </button>
  );
}
