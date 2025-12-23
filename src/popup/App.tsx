import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <div className="flex h-full min-h-screen w-full bg-background text-foreground">
      <Routes>
        {/* IMPORTANT: handle popup.html */}
        <Route path="/popup.html" element={<Navigate to="/home" replace />} />

        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}
