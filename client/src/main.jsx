import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/index.css";
import "./styles/auth.css";
import "./styles/landing.css";
import "./styles/dashboard.css";
import "./styles/profile.css";
import "./styles/matches.css";
import "./styles/requests.css";
import "./styles/notifications.css";
import "./styles/settings.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
