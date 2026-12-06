import { cn } from "@/lib/utils";
import DataRow from "@/components/smartfarm/DataRow";

export default function OptionCard({ option, selected, onSelect }) {
  return (
    <label
      className={cn(
        "block cursor-pointer rounded-xl border-2 p-4 transition-all focus-within:ring-2 focus-within:ring-ring/40 focus-within:ring-offset-2",
        selected
          ? "border-primary bg-accent shadow-sm"
          : "border-border bg-card hover:border-primary/35"
      )}
    >
      <span className="flex items-start gap-3">
        <input
          type="radio"
          name="irrigation-option"
          value={option.id}
          checked={selected}
          onChange={onSelect}
          className="sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
            selected ? "border-primary" : "border-muted-foreground/50"
          )}
        >
          {selected && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-semibold leading-snug text-foreground">
            {option.label}
          </span>

          <span className="mt-3 block space-y-2">
            <DataRow label="Ώρα έναρξης" value={option.startTime} />
            <DataRow label="Εκτιμώμενο νερό" value={option.water} />
            <DataRow label="Ενέργεια δικτύου" value={option.energy} />
            <DataRow label="Κάλυψη από φωτοβολταϊκά" value={option.solar} />
          </span>

          <span className="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <span
              className="block h-full rounded-full bg-primary/70"
              style={{ width: `${option.solarValue}%` }}
            />
          </span>
        </span>
      </span>
    </label>
  );
}
