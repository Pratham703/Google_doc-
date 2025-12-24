import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

type Props = {
  onBack: () => void;
};

export default function SettingsView({ onBack }: Props) {
  return (
    <div className="px-4 py-6 space-y-4">
      <button
        onClick={onBack}
        className="text-xs text-muted hover:text-foreground"
      >
        ← Back
      </button>

      <h2 className="text-sm font-semibold">Settings</h2>

      <div className="space-y-3">
        <Input placeholder="API Key (placeholder)" />
        <Input placeholder="Base URL" />
        <Button className="w-full">Save</Button>
      </div>
    </div>
  );
}
