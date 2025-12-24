import { ScrollArea } from "../components/ui/scroll-area";

export default function ChatView() {
  return (
    <ScrollArea>
      <div className="flex h-full items-center justify-center text-sm text-muted px-4">
        Ask something to get started.
      </div>
    </ScrollArea>
  );
}
