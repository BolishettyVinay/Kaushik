import React from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatBubble from "./components/ChatBubble";
import AppRoutes from "./routes";

export default function App() {
  const app = {
    fontFamily:
      "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    background:
      "radial-gradient(1200px 600px at 10% 10%, rgba(79,70,229,0.04), transparent), radial-gradient(1000px 500px at 90% 90%, rgba(99,102,241,0.03), transparent)",
    color: "#0f172a",

    // IMPORTANT: Fix footer movement
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  };

  const content = {
    flex: 1, // pushes footer down
  };

  return (
    <div style={app}>
      <BrowserRouter>
        <Navbar />

        <main style={content}>
          <AppRoutes />
        </main>

        <Footer />
      </BrowserRouter>

      <ChatBubble />
    </div>
  );
}
