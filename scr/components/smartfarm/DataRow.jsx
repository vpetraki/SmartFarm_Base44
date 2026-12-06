import { cn } from "@/lib/utils";

export default function DataRow({ label, value, emphasis = false }) {
  return (
    <span className="flex items-baseline justify-between gap-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span
        className={cn(
          "shrink-0 text-right text-sm tabular-nums",
          emphasis ? "font-semibold text-foreground" : "font-medium text-foreground/90"
        )}
      >
        {value}
      </span>
    </span>
  );
}
