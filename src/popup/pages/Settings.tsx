import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";

export default function Settings() {
  const [apiKey, setApiKey] = useState("");
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    setApiKey(localStorage.getItem("apiKey") || "");
    setBaseUrl(localStorage.getItem("baseUrl") || "");
  }, []);

  const handleSave = () => {
    localStorage.setItem("apiKey", apiKey);
    localStorage.setItem("baseUrl", baseUrl);
    alert("Saved (placeholder)");
  };

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <header className="shrink-0 border-b px-4 py-3">
        <Link to="/home" className="text-sm underline">
          ← Back
        </Link>
        <h1 className="mt-2 text-base font-semibold">Settings</h1>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        <Card>
          <label className="text-sm font-medium">API Key</label>
          <Input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
          />
        </Card>

        <Card>
          <label className="text-sm font-medium">Base URL</label>
          <Input
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://api.openai.com/v1"
          />
        </Card>
      </main>

      {/* Footer */}
      <footer className="shrink-0 border-t px-4 py-3">
        <Button className="w-full" onClick={handleSave}>
          Save
        </Button>
      </footer>
    </div>
  );
}
