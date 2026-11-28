import "@mantine/core/styles.css";

import { MantineProvider } from "@mantine/core";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider>
      <p>Pattern Base install fixture</p>
    </MantineProvider>
  </StrictMode>,
);
