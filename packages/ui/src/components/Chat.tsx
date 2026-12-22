import * as React from "react";
import { SendHorizontal } from "lucide-react";
import { cn } from "../utils";
import { Button } from "./Button";

// ── ChatThread ────────────────────────────────────────────────────────────────

export interface ChatThreadProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Names the conversation for screen readers */
  "aria-label": string;
}

/**
 * Scrolling conversation. New messages are announced to screen readers.
 *
 * @example
 * ```tsx
 * <ChatThread aria-label="Chat with Sarah">
 *   <ChatMessage author="Sarah" time="9:02">Can you cover nursery?</ChatMessage>
 *   <ChatMessage side="sent" time="9:04">Yes, happy to.</ChatMessage>
 * </ChatThread>
 * ```
 */
const ChatThread = ({ className, ...props }: ChatThreadProps) => (
  <div
    role="log"
    tabIndex={0}
    className={cn(
      "flex flex-col gap-4 overflow-y-auto p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
      className
    )}
    {...props}
  />
);
ChatThread.displayName = "ChatThread";

// ── ChatMessage ───────────────────────────────────────────────────────────────

export interface ChatMessageProps {
  children: React.ReactNode;
  /** `sent` is the current user */
  side?: "received" | "sent";
  author?: string;
  time?: string;
  avatar?: React.ReactNode;
  /** Delivery note, such as "Read" */
  status?: string;
  className?: string;
}

const ChatMessage = ({
  children,
  side = "received",
  author,
  time,
  avatar,
  status,
  className,
}: ChatMessageProps) => {
  const isSent = side === "sent";
  const meta = [author, time].filter(Boolean).join(" · ");
  return (
    <div className={cn("flex items-end gap-2", isSent && "flex-row-reverse", className)}>
      {avatar}
      <div className={cn("flex max-w-[80%] flex-col gap-1", isSent && "items-end")}>
        {meta && <span className="px-1 text-xs text-muted-foreground">{meta}</span>}
        <div
          className={cn(
            "whitespace-pre-wrap break-words rounded-lg px-4 py-2.5 text-sm",
            isSent
              ? "rounded-br-none bg-accent text-accent-foreground"
              : "rounded-bl-none border border-border bg-surface text-foreground"
          )}
        >
          {children}
        </div>
        {status && <span className="px-1 text-xs text-muted-foreground">{status}</span>}
      </div>
    </div>
  );
};
ChatMessage.displayName = "ChatMessage";

// ── ChatTyping ────────────────────────────────────────────────────────────────

export interface ChatTypingProps {
  /** Who is typing */
  author: string;
}

const ChatTyping = ({ author }: ChatTypingProps) => (
  <div className="flex items-center gap-2 text-xs text-muted-foreground">
    <span
      aria-hidden="true"
      className="flex gap-1 rounded-lg rounded-bl-none border border-border bg-surface px-3 py-3"
    >
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="size-1.5 rounded-full bg-muted motion-safe:animate-pulse"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
    {author} is typing…
  </div>
);
ChatTyping.displayName = "ChatTyping";

// ── ChatComposer ──────────────────────────────────────────────────────────────

export interface ChatComposerProps {
  /** Runs with the trimmed message. The field clears afterwards. */
  onSend: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

const ChatComposer = ({
  onSend,
  placeholder = "Write a message…",
  disabled = false,
  className,
}: ChatComposerProps) => {
  const [text, setText] = React.useState("");

  const send = () => {
    const message = text.trim();
    if (!message) return;
    onSend(message);
    setText("");
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
      className={cn("flex items-end gap-2 border-t border-border bg-surface p-3", className)}
    >
      <textarea
        rows={1}
        aria-label={placeholder}
        placeholder={placeholder}
        value={text}
        disabled={disabled}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          send();
        }}
        className="max-h-32 min-h-10 flex-1 resize-none rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground [field-sizing:content] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button type="submit" size="icon" aria-label="Send" disabled={disabled || !text.trim()}>
        <SendHorizontal />
      </Button>
    </form>
  );
};
ChatComposer.displayName = "ChatComposer";

export { ChatThread, ChatMessage, ChatTyping, ChatComposer };
