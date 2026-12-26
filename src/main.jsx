import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Vista1 } from "./components/views/vista1";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Vista1 />
  </StrictMode>,
);
