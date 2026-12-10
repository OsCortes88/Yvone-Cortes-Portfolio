import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Prerendered pages (scripts/prerender.js) ship their head tags as plain HTML
// for link-preview bots and crawlers that don't run JavaScript. Once the app
// runs, <PageMeta> renders the same tags, so remove the static copies first to
// avoid duplicates (and stale tags after navigating to another page).
document.querySelectorAll("[data-static-head]").forEach((el) => el.remove());

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
