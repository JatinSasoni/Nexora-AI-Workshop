import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
// One dark theme for every Clerk screen (sign-in, user menu, pricing), matching the site.
const clerkAppearance = {
  variables: {
    colorBackground: "#0a0e1c",
    colorText: "#f4f6ff",
    colorTextSecondary: "#a2aac6",
    colorPrimary: "#f4f6ff",
    colorTextOnPrimaryBackground: "#05070f",
    colorNeutral: "#ffffff",
    colorInputBackground: "#05070f",
    colorInputText: "#f4f6ff",
    colorDanger: "#ff6b6b",
    fontFamily: "Geist, system-ui, sans-serif",
    borderRadius: "0.75rem",
  },
};

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

createRoot(document.getElementById("root")).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY} appearance={clerkAppearance}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ClerkProvider>
);
