import { useState } from "react";

import type {
  ChatAssistantConversation,
  ChatAssistantMessage,
  ChatAssistantProps,
} from "@patternbase/core";

import { useChatComposerDemo } from "./chat-composer-demo";
import { useChatWelcomeDemo } from "./chat-welcome-demo";

import { demoCitations, demoFollowUps, demoSteps } from "@/data/demo-data";

const initialConversations: ChatAssistantConversation[] = [
  { id: "components", title: "Explaining React components" },
  { id: "launch", title: "Launch email draft" },
  { id: "trip", title: "Weekend in Lisbon" },
];

const initialThreads: Record<string, ChatAssistantMessage[]> = {
  components: [
    {
      id: "m1",
      role: "user",
      content: "What is a React component?",
    },
    {
      id: "m2",
      role: "assistant",
      content:
        "React components are reusable pieces of UI. Each one takes props and returns the markup to show, so you can build a page by composing small parts.",
      steps: demoSteps,
      citations: demoCitations,
      caveat: "AI can make mistakes. Check important information.",
      followUps: demoFollowUps,
    },
  ],
};

let nextId = 0;
const newId = (prefix: string) => `${prefix}-${String(nextId++)}`;

/**
 * Local state behind the chat assistant preview in every UI library: the same
 * controlled props a real app would wire to its backend. Sending replies with
 * a canned answer, so the whole screen can be tried.
 */
export function useChatAssistantDemo(): ChatAssistantProps {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState("components");
  const [threads, setThreads] = useState(initialThreads);
  const composer = useChatComposerDemo([]);
  const welcome = useChatWelcomeDemo();

  const append = (...added: ChatAssistantMessage[]) => {
    setThreads((current) => ({
      ...current,
      [activeId]: [...(current[activeId] ?? []), ...added],
    }));
  };

  const ask = (prompt: string) => {
    const text = prompt.trim();
    if (!text) return;
    append(
      { id: newId("user"), role: "user", content: text },
      {
        id: newId("assistant"),
        role: "assistant",
        content:
          "This is a canned reply. In your app, show the model's answer here and wire the callbacks to your backend.",
        followUps: demoFollowUps,
      },
    );
  };

  return {
    conversations,
    activeConversationId: activeId,
    onSelectConversation: setActiveId,
    onNewConversation: () => {
      const id = newId("conversation");
      setConversations((current) => [{ id, title: "New chat" }, ...current]);
      setActiveId(id);
    },
    messages: threads[activeId] ?? [],
    welcome: {
      ...welcome,
      onAction: () => undefined,
      onSelectSuggestion: (suggestion) => {
        ask(suggestion.prompt);
      },
    },
    composer: {
      ...composer,
      onSend: (prompt) => {
        composer.onSend(prompt);
        ask(prompt);
      },
    },
    onRegenerate: () => undefined,
    onSelectFollowUp: (_messageId, followUp) => {
      ask(followUp.text);
    },
  };
}
