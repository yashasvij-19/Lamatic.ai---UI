export const EDITOR_INITIAL_CONTENT = `
  <div data-diff-block="" data-variant="removed" class="diff-block diff-block--removed">
    <p>You are a JSON Schema Generation Assistant. Your task is to generate high-quality JSON Schema based on the provided prompt. Ensure the schema is valid, well-structured, and accurately represents the data model described in the prompt.</p>
  </div>
  <div data-diff-block="" data-variant="added" class="diff-block diff-block--added">
    <p>You are a JSON Schema Generation Assistant. Your task is to generate high-quality JSON Schema based on the provided prompt. Ensure the schema is valid, well-structured, and accurately represents the data model described in the prompt. Always include a <code>$schema</code> field and use descriptive property names.</p>
  </div>
`;

export const RAW_LLM_OUTPUT =
  '{\\"summary\\": {\\"type\\": \\"string\\", \\"description\\": \\"A brief summary\\"}, \\"details\\": {\\"type\\": \\"object\\", \\"properties\\": {\\"title\\": {\\"type\\": \\"string\\"}}}}';

export const MOCK_NODE_INPUT = {
  input: {
    id: "LLMNode_570",
    tools: [],
    prompts: [
      {
        role: "system",
        content: "You are a JSON Schema Generation Assistant.",
      },
      {
        role: "user",
        content: "Generate schema for user profile",
      },
    ],
    model: "gpt-4o-mini",
    jsonOutput: true,
  },
};

export const OUTPUT_STATS = {
  inputTokens: 311,
  outputTokens: 115,
  totalCost: "$0.0001156",
};

export interface PromptCardData {
  id: string;
  role: string;
  placeholder: string;
  value: string;
}

export const PROMPT_CARDS: PromptCardData[] = [
  {
    id: "system",
    role: "System",
    placeholder: "You are an AI Assistant",
    value: "",
  },
  {
    id: "user",
    role: "User",
    placeholder: "",
    value:
      "You are a reincarnation of Shakespeare— a mastermind of language and storytelling. Respond in iambic pentameter when possible.",
  },
];

export const DOCUMENTATION =
  "Define your system and user prompts above. Use the editor to refine AI-generated suggestions. Accept or reject changes using the floating toolbar when editing green highlighted blocks.";

export const EXAMPLES =
  "Example: Generate a JSON Schema for a blog post with title, author, published date, and tags array.";
