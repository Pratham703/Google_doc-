import * as React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiSettings, FiMoon } from "react-icons/fi";
import { app } from "../agent";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, `You: ${input}`]);
    setLoading(true);

    try {
      const result = await app.invoke({ input, messages: [] });
      const reply =
        result?.messages?.at(-1)?.content ?? "No response from agent";
      setMessages((prev) => [...prev, `Agent: ${reply}`]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-[380px] mx-auto flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h1 className="text-sm font-semibold">AI Assistant</h1>
        <div className="flex gap-3">
          <button onClick={toggleTheme}>
            <FiMoon />
          </button>
          <Link to="/settings">
            <FiSettings />
          </Link>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
        {messages.map((msg, i) => (
          <Card key={i}>
            <CardContent>{msg}</CardContent>
          </Card>
        ))}
      </div>

      <div className="border-t px-3 py-3">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInput(e.target.value)
            }
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
              e.key === "Enter" && handleSend()
            }
            disabled={loading}
          />
          <Button onClick={handleSend} disabled={loading}>
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
