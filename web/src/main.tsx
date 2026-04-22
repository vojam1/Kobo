import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <Toaster
      position="bottom-center"
      toastOptions={{
        // Define default options
        className: "",
        duration: 5000,
        style: {
          background: "#1e293b", // Change this to your theme's background
          color: "#fff", // Change this to your theme's text color
          borderRadius: "10px",
          border: "1px solid #334155",
        },
      }}
    />
  </StrictMode>,
);
