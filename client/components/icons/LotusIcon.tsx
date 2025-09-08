import { cn } from "@/lib/utils";

export function LotusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("fill-accent", className)}>
      <path d="M32 8c5 10 5 18 0 24-5-6-5-14 0-24zm-9 6c-1 8 2 14 8 18-8 0-13-5-15-13 2-3 4-4 7-5zm18 0c3 1 5 2 7 5-2 8-7 13-15 13 6-4 9-10 8-18zM9 26c7 1 12 4 15 9-8-2-14-5-15-9zm46 0c-1 4-7 7-15 9 3-5 8-8 15-9zM14 38c6 2 12 3 18 3s12-1 18-3c-4 6-12 10-18 10S18 44 14 38z" />
    </svg>
  );
}

export default LotusIcon;
