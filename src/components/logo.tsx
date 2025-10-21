import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      >
        <path d="M20.72 2.2a1.05 1.05 0 0 0-1.48 0L6.5 17.06l-4.24 4.24a2.12 2.12 0 0 0 3 3L9.5 20.06l12.7-12.7a1.05 1.05 0 0 0 0-1.48z" />
        <path d="m15 5 4 4" />
      </svg>
      <span className="font-headline font-bold text-lg text-foreground">
        Kreatív Koponya
      </span>
    </div>
  );
}
