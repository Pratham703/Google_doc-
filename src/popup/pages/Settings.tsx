import * as React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

export default function Settings() {
  const [apiKey, setApiKey] = useState("");
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    setApiKey(localStorage.getItem("apiKey") || "");
    setBaseUrl(localStorage.getItem("baseUrl") || "");
  }, []);

  return (
    <div className="h-screen w-[380px] mx-auto flex flex-col">
      <div className="px-4 py-3 border-b">
        <Link to="/home">← Back</Link>
        <h1 className="text-lg font-semibold mt-2">Settings</h1>
      </div>

      <div className="flex-1 px-4 py-4 space-y-4">
        <Card>
          <CardContent>
            <label className="block mb-1 text-sm font-medium">API Key</label>
            <Input
              type="password"
              value={apiKey}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setApiKey(e.target.value)
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <label className="block mb-1 text-sm font-medium">Base URL</label>
            <Input
              value={baseUrl}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setBaseUrl(e.target.value)
              }
            />
          </CardContent>
        </Card>
      </div>

      <div className="px-4 py-3 border-t">
        <Button className="w-full">Save</Button>
      </div>
    </div>
  );
}
