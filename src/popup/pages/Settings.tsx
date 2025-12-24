import { Link } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export default function Settings() {
  return (
    <div className="flex h-full flex-col">
      <header className="border-b border-border px-4 py-3">
        <Link to="/home" className="text-xs text-muted hover:text-text">
          ← Back
        </Link>
        <h2 className="mt-2 text-sm font-semibold">Settings</h2>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        <Card>
          <label className="text-xs text-muted">API Key</label>
          <Input type="password" placeholder="sk-..." />
        </Card>

        <Card>
          <label className="text-xs text-muted">Base URL</label>
          <Input placeholder="https://api.openai.com/v1" />
        </Card>
      </main>

      <footer className="border-t border-border px-4 py-3">
        <Button className="w-full">Save</Button>
      </footer>
    </div>
  );
}
