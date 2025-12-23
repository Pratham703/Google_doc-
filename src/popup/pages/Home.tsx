import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    setResponse("Thinking… (placeholder)");
  };

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <header className="shrink-0 border-b px-4 py-3 flex items-center justify-between">
        <h1 className="text-base font-semibold">AI Assistant</h1>
        <Link to="/settings" className="text-sm underline">
          Settings
        </Link>
      </header>

      {/* Scrollable content */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {response && (
          <Card>
            <p className="text-sm text-muted-foreground">{response}</p>
          </Card>
        )}
      </main>

      {/* Input area (Copilot-like) */}
      <footer className="shrink-0 border-t px-4 py-3">
        <div className="flex gap-2">
          <Input
            placeholder="Ask something…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button onClick={handleSend}>Send</Button>
        </div>
      </footer>
    </div>
  );
}
