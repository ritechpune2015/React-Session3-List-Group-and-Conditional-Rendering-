import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TechList } from "./components/listdemo";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TechList />
  </StrictMode>
);
