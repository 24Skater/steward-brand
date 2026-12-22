import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles.css";
import { loadPage } from "./app";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root");

const path = window.location.pathname.slice(import.meta.env.BASE_URL.length);
const { Page } = await loadPage(path.replace(/index\.html$/, ""));

// Pages are prerendered for the build. The dev server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, <Page />);
else createRoot(root).render(<Page />);
