import { createRoot } from "react-dom/client"
import { StrictMode } from "react"
import App from "./App.tsx"
import "./globals.css"

if (typeof document !== "undefined") {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}