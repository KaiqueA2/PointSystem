import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./auth/AuthContext.jsx";
import PlatformApp from "./platform/PlatformApp.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <PlatformApp />
    </AuthProvider>
  </StrictMode>,
);
