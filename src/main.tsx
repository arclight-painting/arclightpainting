import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initPhoneClickTracking } from "./lib/phoneClickTracking";

initPhoneClickTracking();

createRoot(document.getElementById("root")!).render(<App />);
