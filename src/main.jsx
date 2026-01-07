import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home5component from "./home5";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <h1>Bismillah</h1>
    <Home5component />
  </StrictMode>
);
