import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <div className="w-[380px] h-[520px] bg-background">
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
