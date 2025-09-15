import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CookingApp } from "./CookingApp";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CookingApp />
  </StrictMode>
);
