import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      className={`w-full rounded-md border border-border bg-background px-2 py-1 text-sm outline-none placeholder:text-muted ${className}`}
    />
  );
}
