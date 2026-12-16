// Pendo's agent analytics API. The Pendo snippet defines window.pendo once it loads,
// so callers use optional chaining and skip tracking when Pendo isn't on the page.
interface PendoAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent?: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: PendoAgentMetadata) => void;
  };
}
