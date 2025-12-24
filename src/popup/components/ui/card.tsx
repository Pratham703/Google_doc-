import * as React from "react";

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-bg p-3">{children}</div>
  );
}
