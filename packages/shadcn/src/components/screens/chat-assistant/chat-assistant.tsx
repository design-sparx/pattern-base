import type {
  ChatAssistantConversation,
  ChatAssistantProps,
} from "@patternbase/core";

import { ChatComposer } from "../../blocks/chat-composer/chat-composer";
import { ChatResponse } from "../../blocks/chat-response/chat-response";
import { ChatWelcome } from "../../blocks/chat-welcome/chat-welcome";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ConversationListProps {
  conversations: ChatAssistantConversation[];
  activeConversationId?: string;
  onSelectConversation: (conversationId: string) => void;
  onNewConversation: () => void;
}

/**
 * A row above the thread on narrow containers, a column beside it from the
 * `@[40rem]` container width up.
 */
function ConversationList({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
}: ConversationListProps) {
  return (
    <nav
      aria-label="Conversations"
      className="@[40rem]:w-60 @[40rem]:flex-col @[40rem]:items-stretch @[40rem]:overflow-x-visible @[40rem]:overflow-y-auto @[40rem]:border-r @[40rem]:border-b-0 flex shrink-0 items-center gap-1 overflow-x-auto border-b p-2"
    >
      <Button
        variant="outline"
        size="sm"
        className="@[40rem]:w-full shrink-0"
        onClick={onNewConversation}
      >
        New chat
      </Button>
      {conversations.map((conversation) => (
        <Button
          key={conversation.id}
          variant={
            conversation.id === activeConversationId ? "secondary" : "ghost"
          }
          size="sm"
          aria-current={
            conversation.id === activeConversationId ? "true" : undefined
          }
          className="@[40rem]:w-full shrink-0 justify-start"
          onClick={() => {
            onSelectConversation(conversation.id);
          }}
        >
          <span className="truncate">{conversation.title}</span>
        </Button>
      ))}
    </nav>
  );
}

export function ChatAssistant({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  messages,
  welcome,
  composer,
  onRegenerate,
  onSelectFollowUp,
}: ChatAssistantProps) {
  // Container queries style descendants, never the container itself, so the
  // row/column switch lives on the inner wrapper.
  return (
    <div className="@container h-full min-h-0 w-full">
      <div className="@[40rem]:flex-row flex h-full min-h-0 w-full flex-col">
        <ConversationList
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelectConversation={onSelectConversation}
          onNewConversation={onNewConversation}
        />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <ScrollArea className="min-h-0 flex-1">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4">
              {messages.length === 0 ? (
                <ChatWelcome {...welcome} />
              ) : (
                messages.map((message) =>
                  message.role === "user" ? (
                    <p
                      key={message.id}
                      className="bg-muted max-w-[85%] self-end whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm"
                    >
                      {message.content}
                    </p>
                  ) : (
                    <ChatResponse
                      key={message.id}
                      content={message.content}
                      steps={message.steps ?? []}
                      isStreaming={message.isStreaming}
                      citations={message.citations ?? []}
                      onRegenerate={() => {
                        onRegenerate(message.id);
                      }}
                      isRegenerating={message.isRegenerating}
                      caveat={message.caveat}
                      followUps={message.followUps ?? []}
                      onSelectFollowUp={(followUp) => {
                        onSelectFollowUp(message.id, followUp);
                      }}
                    />
                  ),
                )
              )}
            </div>
          </ScrollArea>
          {/* The composer is tall; cap it so the thread keeps most of the height. */}
          <div className="max-h-[55%] shrink-0 overflow-y-auto border-t p-4">
            <div className="mx-auto w-full max-w-3xl">
              <ChatComposer {...composer} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
