import { renderToString } from "react-dom/server";
import { loadPage, paths } from "./app";

export { paths };

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export async function render(path: string): Promise<{ head: string; app: string }> {
  const { Page, meta } = await loadPage(path);
  const title = path === "" ? meta.title : `${meta.title} | Steward brand kit`;
  return {
    head: `<title>${escape(title)}</title>
    <meta name="description" content="${escape(meta.description)}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(meta.description)}" />`,
    app: renderToString(<Page />),
  };
}
