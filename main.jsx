import { createRoot } from "react-dom/client";
import "./app/globals.css";
import Page from "./app/page.jsx";
import CopyrightProtection from "./app/CopyrightProtection.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <Page />
    <CopyrightProtection />
  </>
);
