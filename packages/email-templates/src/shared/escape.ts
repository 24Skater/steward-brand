/** Make any value safe to place in HTML text or a quoted attribute. */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Only web and mail links. Anything else, such as javascript:, becomes "#". */
export function safeUrl(url: string): string {
  if (/^(https?:|mailto:)/i.test(url.trim())) {
    return escapeHtml(url);
  }
  return "#";
}

/** Like safeUrl, and also images attached to the email (cid:) or written into it. */
export function safeImageUrl(url: string): string {
  return /^(cid:|data:image\/)/i.test(url.trim()) ? escapeHtml(url) : safeUrl(url);
}
