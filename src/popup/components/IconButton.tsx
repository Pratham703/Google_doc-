import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement>;

export default function IconButton({ className = "", ...props }: Props) {
  return (
    <button
      {...props}
      className={`flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted hover:bg-muted hover:text-foreground transition ${className}`}
    />
  );
}
