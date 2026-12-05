import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import Lighting from "./Lighting";
import "./styles.css";

document.documentElement.classList.add("js");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {window.location.pathname.replace(/\/+$/, "") === "/lighting" ? <Lighting /> : <App />}
  </StrictMode>,
);
