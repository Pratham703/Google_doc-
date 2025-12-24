import { useState } from "react";
import { Settings } from "lucide-react";

import ThemeToggle from "../components/ThemeToggle";
import IconButton from "../components/IconButton";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";

import ChatView from "../views/ChatView";
import SettingsView from "../views/SettingsView";

export default function Home() {
  const [view, setView] = useState<"chat" | "settings">("chat");

  return (
    <div className="flex h-full flex-col bg-background">
      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-3">
        <h1 className="text-sm font-semibold">AI Assistant</h1>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <IconButton onClick={() => setView("settings")} title="Settings">
            <Settings size={14} />
          </IconButton>
        </div>
      </header>

      <Separator />

      {/* CONTENT */}
      <main className="flex-1 min-h-0">
        {view === "chat" ? (
          <ChatView />
        ) : (
          <SettingsView onBack={() => setView("chat")} />
        )}
      </main>

      {/* INPUT BAR */}
      {view === "chat" && (
        <>
          <Separator />
          <footer className="px-4 py-3">
            <div className="flex items-center gap-2">
              <Input placeholder="Ask something..." />
              <Button>Send</Button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
