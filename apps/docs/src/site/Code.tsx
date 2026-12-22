import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@steward-apps/ui";

export const CopyButton = ({ text }: { text: string }) => {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setState("copied"),
          () => setState("failed")
        )
      }
    >
      {state === "copied" ? <Check /> : <Copy />}
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : "Copy"}
      </span>
    </Button>
  );
};

export interface CodeProps {
  code: string;
  /** Highlighted at build time from our own source files, so it is safe to insert. */
  html: string;
}

export const Code = ({ code, html }: CodeProps) => (
  <div className="relative overflow-hidden rounded-lg bg-[#0b1626]">
    <div
      data-theme="dark"
      className="absolute right-2 top-2 z-10 rounded-md bg-[#0b1626] text-foreground"
    >
      <CopyButton text={code} />
    </div>
    <div dangerouslySetInnerHTML={{ __html: html }} />
  </div>
);
