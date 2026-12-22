import { useState } from "react";
import {
  Avatar,
  AvatarFallback,
  ChatComposer,
  ChatMessage,
  ChatThread,
  ChatTyping,
} from "@steward-apps/ui";

/** Write something and press Enter. Shift and Enter starts a new line. */
export function Conversation() {
  const [sent, setSent] = useState<string[]>([]);
  const avatar = (
    <Avatar size="sm">
      <AvatarFallback>SC</AvatarFallback>
    </Avatar>
  );
  return (
    <div className="w-full max-w-md overflow-hidden rounded-lg border border-border">
      <ChatThread aria-label="Chat with Sarah" className="h-80">
        <ChatMessage author="Sarah" time="9:02" avatar={avatar}>
          Morning! Two nursery volunteers called in sick. Can you help at 11?
        </ChatMessage>
        <ChatMessage side="sent" time="9:04" status="Read">
          Yes, happy to. Should I come early?
        </ChatMessage>
        <ChatMessage author="Sarah" time="9:05" avatar={avatar}>
          10:45 would be perfect. Thank you!
        </ChatMessage>
        {sent.map((message, index) => (
          <ChatMessage key={index} side="sent" status="Sent">
            {message}
          </ChatMessage>
        ))}
      </ChatThread>
      <ChatComposer
        placeholder="Message Sarah…"
        onSend={(message) => setSent([...sent, message])}
      />
    </div>
  );
}

export function Typing() {
  return <ChatTyping author="Marcus" />;
}

/** Group chats show each name. */
export function GroupThread() {
  return (
    <ChatThread aria-label="Worship team" className="w-full max-w-md">
      <ChatMessage author="Marcus" time="Sat 4:10">
        Setlist is up. First song is now in G.
      </ChatMessage>
      <ChatMessage author="Priya" time="Sat 4:22">
        Got it. Do we still end with the hymn?
      </ChatMessage>
      <ChatMessage side="sent" time="Sat 4:25">
        We do. Two verses, then the chorus twice.
      </ChatMessage>
    </ChatThread>
  );
}
