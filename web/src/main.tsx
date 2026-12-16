import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import { buildId } from "./pendo-build";
import "./styles.css";

// Starts Novus once, with an anonymous visitor. AuthProvider identifies the signed-in user.
pendo.initialize({
  visitor: {
    id: "",
  },
  buildId,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
