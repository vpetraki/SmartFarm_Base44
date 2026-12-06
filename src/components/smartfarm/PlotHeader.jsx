import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { PLOT } from "@/lib/irrigation";

export default function PlotHeader({ title, meta, showBack = false, onBack }) {
  return (
    <header>
      <div className="flex items-start gap-1">
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Επιστροφή στην προηγούμενη οθόνη"
            className="-ml-2 mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <h1
          className={cn(
            "font-display text-[25px] font-bold leading-[1.15] tracking-tight text-foreground",
            showBack && "pt-2"
          )}
        >
          {title}
        </h1>
      </div>

      <p className="mt-3 text-[17px] font-medium text-foreground/85">{PLOT.name}</p>
      <p className="mt-2 rounded-md bg-muted px-3 py-2 text-[13px] leading-relaxed text-muted-foreground">
        {meta}
      </p>
    </header>
  );
}
