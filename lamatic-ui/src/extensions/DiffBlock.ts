import { Node, mergeAttributes } from "@tiptap/core";

export type DiffVariant = "removed" | "added";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    diffBlock: {
      setDiffBlock: (variant: DiffVariant) => ReturnType;
    };
  }
}

export const DiffBlock = Node.create({
  name: "diffBlock",
  group: "block",
  content: "block+",
  defining: true,

  addAttributes() {
    return {
      variant: {
        default: "removed" as DiffVariant,
        parseHTML: (el) => el.getAttribute("data-variant") ?? "removed",
        renderHTML: (attrs) => ({ "data-variant": attrs.variant }),
      },
    };
  },

  parseHTML() {
    return [{ tag: 'div[data-diff-block=""]' }];
  },

  renderHTML({ HTMLAttributes }) {
    const variant = HTMLAttributes["data-variant"] ?? "removed";
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-diff-block": "",
        class: `diff-block diff-block--${variant}`,
      }),
      0,
    ];
  },

  addCommands() {
    return {
      setDiffBlock:
        (variant: DiffVariant) =>
        ({ commands }) =>
          commands.wrapIn(this.name, { variant }),
    };
  },
});
