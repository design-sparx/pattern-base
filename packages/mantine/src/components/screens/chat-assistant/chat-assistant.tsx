import {
  Box,
  Button,
  Flex,
  Paper,
  ScrollArea,
  Stack,
  Text,
} from "@mantine/core";
import { useElementSize } from "@mantine/hooks";

import type {
  ChatAssistantConversation,
  ChatAssistantProps,
} from "@patternbase/core";

import { ChatComposer } from "../../blocks/chat-composer/chat-composer";
import { ChatResponse } from "../../blocks/chat-response/chat-response";
import { ChatWelcome } from "../../blocks/chat-welcome/chat-welcome";

/** Container width from which the conversation list sits beside the thread. */
const WIDE_FROM = 640;
const BORDER = "1px solid var(--mantine-color-default-border)";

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
  return (
    <Flex
      component="nav"
      aria-label="Conversations"
      direction={wide ? "column" : "row"}
      align={wide ? "stretch" : "center"}
      gap={4}
      p="xs"
      w={wide ? 240 : undefined}
      style={{
        flexShrink: 0,
        overflowX: wide ? "visible" : "auto",
        overflowY: wide ? "auto" : "visible",
        borderBottom: wide ? undefined : BORDER,
        borderRight: wide ? BORDER : undefined,
      }}
    >
      <Button
        variant="default"
        size="xs"
        fullWidth={wide}
        style={{ flexShrink: 0 }}
        onClick={onNewConversation}
      >
        New chat
      </Button>
      {conversations.map((conversation) => (
        <Button
          key={conversation.id}
          variant={
            conversation.id === activeConversationId ? "light" : "subtle"
          }
          color="gray"
          size="xs"
          justify="flex-start"
          fullWidth={wide}
          aria-current={
            conversation.id === activeConversationId ? "true" : undefined
          }
          style={{ flexShrink: 0 }}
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
  const { ref, width } = useElementSize<HTMLDivElement>();
  const wide = width >= WIDE_FROM;

  return (
    <Flex
      ref={ref}
      direction={wide ? "row" : "column"}
      h="100%"
      w="100%"
      style={{ minHeight: 0 }}
    >
      <ConversationList
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={onSelectConversation}
        onNewConversation={onNewConversation}
        wide={wide}
      />
      <Flex direction="column" flex={1} style={{ minHeight: 0, minWidth: 0 }}>
        <ScrollArea style={{ flex: 1, minHeight: 0 }}>
          <Stack maw={768} mx="auto" p="md" gap="lg">
            {messages.length === 0 ? (
              <ChatWelcome {...welcome} />
            ) : (
              messages.map((message) =>
                message.role === "user" ? (
                  <Paper
                    key={message.id}
                    bg="var(--mantine-color-default-hover)"
                    radius="xl"
                    px="md"
                    py="xs"
                    maw="85%"
                    style={{ alignSelf: "flex-end" }}
                  >
                    <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                      {message.content}
                    </Text>
                  </Paper>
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
          </Stack>
        </ScrollArea>
        {/* The composer is tall; cap it so the thread keeps most of the height. */}
        <Box
          p="md"
          mah="55%"
          style={{ borderTop: BORDER, overflowY: "auto", flexShrink: 0 }}
        >
          <Box maw={768} mx="auto">
            <ChatComposer {...composer} />
          </Box>
        </Box>
      </Flex>
    </Flex>
  );
}
