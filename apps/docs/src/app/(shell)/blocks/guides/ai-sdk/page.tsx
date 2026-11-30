import type { Metadata } from "next";
import Link from "next/link";

import { TableOfContents } from "@/components/preview/table-of-contents";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Connect blocks to the Vercel AI SDK",
  description:
    "Wire the Chat composer and Chat response callbacks to the Vercel AI SDK chat hook.",
};

const tocItems = [
  { id: "overview", label: "Overview" },
  { id: "install", label: "Install the SDK" },
  { id: "composer", label: "Chat composer" },
  { id: "response", label: "Chat response" },
  { id: "notes", label: "Notes" },
];

const installCode = `npm install ai @ai-sdk/react`;

const composerCode = `"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";

// ChatComposer from the block you installed (shadcn/ui, Mantine or Ant Design).
import { ChatComposer } from "@/components/patternbase/blocks/chat-composer/chat-composer";

export function Composer() {
  const { sendMessage, status, stop } = useChat();
  const [value, setValue] = useState("");
  // You own the attachments, modes and models; this sketch keeps only the prompt.
  const isLoading = status === "submitted" || status === "streaming";

  return (
    <ChatComposer
      value={value}
      onChange={setValue}
      onSend={(prompt) => {
        sendMessage({ text: prompt });
        setValue("");
      }}
      isLoading={isLoading}
      // ...attachments, modes, models and their callbacks
      // Optional: call your own rewrite endpoint, then pass the result back
      // as \`enhancedPrompt\`.
      onEnhance={async (prompt) => {
        /* fetch("/api/enhance", ...) then set enhancedPrompt */
      }}
    />
  );
}`;

const responseCode = `"use client";

import { useChat } from "@ai-sdk/react";

import { ChatResponse } from "@/components/patternbase/blocks/chat-response/chat-response";

export function Answer() {
  const { messages, status, regenerate, sendMessage } = useChat();
  const last = messages.findLast((m) => m.role === "assistant");
  if (!last) return null;

  // Join the text parts of the assistant message into the answer.
  const content = last.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");

  return (
    <ChatResponse
      content={content}
      isStreaming={status === "streaming"}
      onRegenerate={() => regenerate()}
      isRegenerating={status === "submitted"}
      // Map reasoning parts to \`steps\` and source parts to \`citations\`.
      steps={[]}
      citations={[]}
      followUps={[]}
      onSelectFollowUp={(followUp) => sendMessage({ text: followUp.text })}
    />
  );
}`;

function CodeBlock({ code }: Readonly<{ code: string }>) {
  return (
    <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-xs leading-relaxed">
      <code>{code}</code>
    </pre>
  );
}

export default function AiSdkGuidePage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_16rem]">
      <div className="flex min-w-0 flex-col gap-4">
        <section id="overview" className="scroll-mt-24">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                Connect blocks to the Vercel AI SDK
              </CardTitle>
              <CardDescription className="max-w-prose">
                Blocks are presentational. They render the data you pass in and
                call back on user actions, so they have no AI SDK dependency and
                work with any backend. This guide shows one way to wire the{" "}
                <Link href="/blocks/chat-composer">Chat composer</Link> and{" "}
                <Link href="/blocks/chat-response">Chat response</Link>{" "}
                callbacks to the AI SDK chat hook. It is documentation only: no
                code from this page is installed.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        <section id="install" className="scroll-mt-24">
          <Card>
            <CardHeader>
              <CardTitle>Install the SDK</CardTitle>
              <CardDescription>
                Add the SDK and its React hooks to your app, and a route handler
                at <code>/api/chat</code> that streams a model response (see the
                AI SDK docs).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeBlock code={installCode} />
            </CardContent>
          </Card>
        </section>

        <section id="composer" className="scroll-mt-24">
          <Card>
            <CardHeader>
              <CardTitle>Chat composer</CardTitle>
              <CardDescription>
                <code>onSend</code> maps to <code>sendMessage</code>, and{" "}
                <code>isLoading</code> follows the chat <code>status</code>. The
                composer is controlled, so you keep the prompt text in state.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeBlock code={composerCode} />
            </CardContent>
          </Card>
        </section>

        <section id="response" className="scroll-mt-24">
          <Card>
            <CardHeader>
              <CardTitle>Chat response</CardTitle>
              <CardDescription>
                <code>onRegenerate</code> maps to <code>regenerate</code>, and a
                selected follow-up is sent as the next message.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeBlock code={responseCode} />
            </CardContent>
          </Card>
        </section>

        <section id="notes" className="scroll-mt-24">
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground flex flex-col gap-2 text-sm">
              <p>
                These snippets target the AI SDK 5 chat hook. Check the AI SDK
                docs if your version differs: message shapes and helper names
                change between major versions.
              </p>
              <p>
                Import paths assume the installed layout{" "}
                <code>components/patternbase/blocks/&lt;slug&gt;/</code>.
              </p>
              <p>
                The{" "}
                <Link href="/screens/chat-assistant">
                  Chat assistant screen
                </Link>{" "}
                takes the same data in one prop object: pass the composer props
                to <code>composer</code>, and the answer fields (
                <code>steps</code>, <code>citations</code>, <code>caveat</code>,{" "}
                <code>followUps</code>) on each assistant message. Its{" "}
                <code>onRegenerate</code> and <code>onSelectFollowUp</code>{" "}
                callbacks also receive the message id.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>

      <TableOfContents items={tocItems} className="sticky top-4 self-start" />
    </div>
  );
}
