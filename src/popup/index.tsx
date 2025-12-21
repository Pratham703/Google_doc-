import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "../index.css";

import { app } from "./agent";
import { BaseMessage } from "@langchain/core/messages";

function App() {
  const [inputValue, setInputValue] = useState<string>("");
  const [llmResponse, setLlmResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!inputValue.trim()) return;

    setIsLoading(true);
    setLlmResponse(null);

    try {
      const result = await app.invoke({ input: inputValue, messages: [] });
      const messages: BaseMessage[] = result.messages;
      if (messages && messages.length > 0) {
        const lastMessage = messages[messages.length - 1];
        setLlmResponse(lastMessage.content as string);
      } else {
        setLlmResponse("No response from LLM.");
      }
    } catch (error) {
      console.error("Error invoking agent:", error);
      setLlmResponse("Error getting response from LLM.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 w-96">
      <h1 className="text-lg font-semibold mb-4">Ask the Agent</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="e.g., What is the capital of India?"
          className="p-2 border rounded text-black"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-500 text-white p-2 rounded disabled:bg-gray-400"
        >
          {isLoading ? "Thinking..." : "Ask"}
        </button>
      </form>
      {llmResponse && (
        <div className="mt-4 p-2 border-t">
          <h2 className="font-semibold">Response:</h2>
          <p className="mt-2">{llmResponse}</p>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
