import { useEffect, useRef, useState } from "react";
import { cn } from "@steward-apps/ui";

export type EmailWidth = "computer" | "phone";

interface EmailPreviewProps {
  title: string;
  subject: string;
  html: string;
  width: EmailWidth;
}

/** Shows an email as it is sent, in a frame that keeps the site's styles out. */
export const EmailPreview = ({ title, subject, html, width }: EmailPreviewProps) => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    // The links go to example.com, so they would replace the preview.
    const ignoreLink = (event: Event) => event.preventDefault();
    const fit = () => {
      const body = frame.contentDocument?.body;
      if (body?.childElementCount) setHeight(body.offsetHeight);
    };
    const onLoad = () => {
      frame.contentDocument?.addEventListener("click", ignoreLink);
      fit();
    };
    // The page is prerendered, so the email may have loaded before this runs.
    onLoad();
    frame.addEventListener("load", onLoad);
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    return () => {
      frame.removeEventListener("load", onLoad);
      frame.contentDocument?.removeEventListener("click", ignoreLink);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={cn(
        "mx-auto overflow-hidden rounded-xl border border-border bg-surface shadow-lg",
        width === "phone" ? "max-w-[375px]" : "max-w-[720px]"
      )}
    >
      <div className="border-b border-border px-5 py-4">
        <p className="font-semibold">{subject}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">From Grace Community Church</p>
      </div>
      {/* allow-same-origin lets this page measure the email. Scripts stay off. */}
      <iframe
        ref={frameRef}
        title={`${title} email`}
        srcDoc={html}
        sandbox="allow-same-origin"
        style={{ height }}
        className="block w-full bg-white"
      />
    </div>
  );
};
