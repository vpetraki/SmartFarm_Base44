import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import PlotHeader from "@/components/smartfarm/PlotHeader";
import DataRow from "@/components/smartfarm/DataRow";
import SensorStamp from "@/components/smartfarm/SensorStamp";
import { useIrrigation } from "@/components/smartfarm/IrrigationContext";
import { PLOT } from "@/lib/irrigation";

export const Route = createFileRoute("/_flow/epivevaiosi")({
  head: () => ({
    meta: [
      { title: "Επιβεβαίωση άρδευσης · SmartFarm" },
      {
        name: "description",
        content: "Συγκεντρωτικά στοιχεία του επιλεγμένου προγράμματος άρδευσης.",
      },
    ],
  }),
  component: ConfirmationScreen,
});

function ConfirmationScreen() {
  const navigate = useNavigate();
  const { selectedOption, isConfirmed, confirm, cancel } = useIrrigation();

  const handleBack = () => {
    cancel();
    navigate({ to: "/" });
  };

  const handleCancel = () => {
    cancel();
    toast("Η διαδικασία ακυρώθηκε. Δεν καταχωρήθηκε πρόγραμμα άρδευσης.");
    navigate({ to: "/" });
  };

  return (
    <div className="space-y-5">
      <PlotHeader
        title="Επιβεβαίωση άρδευσης"
        meta={`Καλλιέργεια: ${PLOT.crop} | Εδαφική υγρασία ${PLOT.soilMoisture}% | ${PLOT.area}`}
        showBack
        onBack={handleBack}
      />

      {isConfirmed && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-primary/25 bg-accent p-4"
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-primary">Η άρδευση προγραμματίστηκε επιτυχώς</p>
            <p className="mt-1 text-sm text-foreground/75">
              {selectedOption.program}, ώρα έναρξης {selectedOption.startTime}.
            </p>
          </div>
        </div>
      )}

      <section className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <h2 className="font-display text-base font-semibold text-foreground">Επιλεγμένο πρόγραμμα</h2>
        <div className="mt-3 space-y-2.5 border-t border-border pt-3">
          <DataRow label="Πρόγραμμα" value={selectedOption.program} emphasis />
          <DataRow label="Ώρα έναρξης" value={selectedOption.startTime} />
          <DataRow label="Εκτιμώμενο νερό" value={selectedOption.water} />
          <DataRow label="Ενέργεια δικτύου" value={selectedOption.energy} />
          <DataRow label="Κάλυψη από φωτοβολταϊκά" value={selectedOption.solar} />
        </div>
      </section>

      <div className="rounded-xl bg-muted px-4 py-3.5 text-sm leading-relaxed text-foreground/75">
        <p>Η άρδευση θα προγραμματιστεί για τις {selectedOption.startTime}.</p>
        <p>Η ενέργεια δεν έχει ενεργοποιηθεί ακόμη.</p>
      </div>

      <SensorStamp />

      <div className="space-y-2.5 pt-1">
        <Button
          type="button"
          onClick={confirm}
          disabled={isConfirmed}
          className="h-14 w-full text-base font-semibold disabled:bg-primary/12 disabled:text-primary disabled:opacity-100"
        >
          {isConfirmed ? (
            <>
              <Check className="mr-1 h-5 w-5" aria-hidden="true" />
              Προγραμματίστηκε
            </>
          ) : (
            "Επιβεβαίωση προγράμματος"
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
          className="h-14 w-full text-base font-semibold"
        >
          Αλλαγή επιλογής
        </Button>

        <Button
          type="button"
          variant="ghost"
          onClick={handleCancel}
          className="h-12 w-full text-base font-medium text-muted-foreground hover:text-foreground"
        >
          Ακύρωση
        </Button>
      </div>
    </div>
  );
}
