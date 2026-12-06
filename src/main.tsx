import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import Lighting from "./Lighting";
import Town from "./Town";
import { TOWNS } from "./config";
import "./styles.css";

document.documentElement.classList.add("js");

const path = window.location.pathname.replace(/\/+$/, "");
const town = TOWNS.find((t) => path === `/electrician-${t.slug}`);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {path === "/lighting" ? <Lighting /> : town ? <Town slug={town.slug} /> : <App />}
  </StrictMode>,
);
