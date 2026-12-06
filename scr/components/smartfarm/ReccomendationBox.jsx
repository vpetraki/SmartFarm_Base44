import { Leaf } from "lucide-react";

export default function RecommendationBox({ option }) {
  return (
    <section className="rounded-xl border border-primary/15 bg-accent p-4">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
          <Leaf className="h-4 w-4 text-primary" aria-hidden="true" />
        </span>
        <h2 className="font-display text-base font-semibold text-primary">Σύσταση SmartFarm</h2>
      </div>
      <p aria-live="polite" className="mt-2.5 text-sm leading-relaxed text-foreground/80">
        {option.recommendation}
      </p>
    </section>
  );
}
