import { ReactNode } from "react";

export function ScrollArea({ children }: { children: ReactNode }) {
  return <div className="h-full overflow-y-auto pr-1">{children}</div>;
}
