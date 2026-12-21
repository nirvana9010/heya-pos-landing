import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import WhatsNew from "./WhatsNewPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WhatsNew />
  </StrictMode>,
);
