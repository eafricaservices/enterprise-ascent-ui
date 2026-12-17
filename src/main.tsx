import { createRoot } from "react-dom/client";
import App from "./App.tsx";
// Self-hosted brand font (replaces the render-blocking Google Fonts request)
import "@fontsource-variable/montserrat";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
