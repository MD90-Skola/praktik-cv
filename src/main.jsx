import React from "react";
import ReactDOM from "react-dom/client";
import { AppProvider } from "./providers/AppProvider.jsx";
import "./theme/tokens.css";
import "./theme/globals.css";
import App from "./app/App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <AppProvider>
            <App />
        </AppProvider>
    </React.StrictMode>
);
