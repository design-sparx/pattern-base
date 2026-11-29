import { Button, Flex, theme, Typography } from "antd";
import { type RefObject, useEffect, useRef, useState } from "react";

import type {
  ChatAssistantConversation,
  ChatAssistantProps,
} from "@patternbase/core";

import { ChatComposer } from "../../blocks/chat-composer/chat-composer";
import { ChatResponse } from "../../blocks/chat-response/chat-response";
import { ChatWelcome } from "../../blocks/chat-welcome/chat-welcome";

/** Container width from which the conversation list sits beside the thread. */
const WIDE_FROM = 640;

/** The width of the element behind `ref`, kept current as it resizes. */
function useContainerWidth(ref: RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
  return width;
}

interface ConversationListProps {
  conversations: ChatAssistantConversation[];
  activeConversationId?: string;
  onSelectConversation: (conversationId: string) => void;
  onNewConversation: () => void;
  wide: boolean;
}

/** A column beside the thread when wide, a row above it when narrow. */
function ConversationList({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  wide,
}: ConversationListProps) {
  const { token } = theme.useToken();
  const border = `1px solid ${token.colorBorderSecondary}`;
  return (
    <Flex
      component="nav"
      aria-label="Conversations"
      vertical={wide}
      align={wide ? "stretch" : "center"}
      gap={4}
      style={{
        flexShrink: 0,
        padding: token.paddingXS,
        width: wide ? 240 : undefined,
        overflowX: wide ? "visible" : "auto",
        overflowY: wide ? "auto" : "visible",
        borderBottom: wide ? undefined : border,
        borderRight: wide ? border : undefined,
      }}
    >
      <Button
        size="small"
        block={wide}
        style={{ flexShrink: 0 }}
        onClick={onNewConversation}
      >
        New chat
      </Button>
      {conversations.map((conversation) => (
        <Button
          key={conversation.id}
          type="text"
          size="small"
          block={wide}
          aria-current={
            conversation.id === activeConversationId ? "true" : undefined
          }
          style={{
            flexShrink: 0,
            justifyContent: "flex-start",
            background:
              conversation.id === activeConversationId
                ? token.colorFillSecondary
                : undefined,
          }}
          onClick={() => {
            onSelectConversation(conversation.id);
          }}
        >
          {conversation.title}
        </Button>
      ))}
    </Flex>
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
  const { token } = theme.useToken();
  const rootRef = useRef<HTMLDivElement>(null);
  const wide = useContainerWidth(rootRef) >= WIDE_FROM;

  return (
    <Flex
      ref={rootRef}
      vertical={!wide}
      style={{ height: "100%", width: "100%", minHeight: 0 }}
    >
      <ConversationList
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={onSelectConversation}
        onNewConversation={onNewConversation}
        wide={wide}
      />
      <Flex vertical flex={1} style={{ minHeight: 0, minWidth: 0 }}>
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
          <Flex
            vertical
            gap="large"
            style={{
              maxWidth: 768,
              margin: "0 auto",
              padding: token.padding,
            }}
          >
            {messages.length === 0 ? (
              <ChatWelcome {...welcome} />
            ) : (
              messages.map((message) =>
                message.role === "user" ? (
                  <Typography.Paragraph
                    key={message.id}
                    style={{
                      alignSelf: "flex-end",
                      maxWidth: "85%",
                      margin: 0,
                      padding: `${String(token.paddingXS)}px ${String(token.padding)}px`,
                      borderRadius: token.borderRadiusLG * 2,
                      background: token.colorFillTertiary,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {message.content}
                  </Typography.Paragraph>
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
          </Flex>
        </div>
        {/* The composer is tall; cap it so the thread keeps most of the height. */}
        <div
          style={{
            padding: token.padding,
            borderTop: `1px solid ${token.colorBorderSecondary}`,
            maxHeight: "55%",
            overflowY: "auto",
            flexShrink: 0,
          }}
        >
          <div style={{ maxWidth: 768, margin: "0 auto" }}>
            <ChatComposer {...composer} />
          </div>
        </div>
      </Flex>
    </Flex>
  );
}
