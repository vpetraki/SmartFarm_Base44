import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import PlotHeader from "@/components/smartfarm/PlotHeader";
import OptionCard from "@/components/smartfarm/OptionCard";
import RecommendationBox from "@/components/smartfarm/RecommendationBox";
import SensorStamp from "@/components/smartfarm/SensorStamp";
import { useIrrigation } from "@/components/smartfarm/IrrigationContext";
import { IRRIGATION_OPTIONS, PLOT } from "@/lib/irrigation";

export const Route = createFileRoute("/_flow/")({
  head: () => ({
    meta: [
      { title: "Σύγκριση επιλογών άρδευσης · SmartFarm" },
      {
        name: "description",
        content: "Σύγκριση δύο προγραμμάτων άρδευσης για το Αγροτεμάχιο Α στη Νίκη Λάρισας.",
      },
    ],
  }),
  component: ComparisonScreen,
});

function ComparisonScreen() {
  const navigate = useNavigate();
  const { selectedId, selectedOption, select } = useIrrigation();

  return (
    <div className="space-y-5">
      <PlotHeader
        title="Σύγκριση επιλογών άρδευσης"
        meta={`Καλλιέργεια: ${PLOT.crop} | Εδαφική υγρασία ${PLOT.soilMoisture}%`}
      />

      <div role="radiogroup" aria-label="Επιλογές άρδευσης" className="space-y-3">
        {IRRIGATION_OPTIONS.map((option) => (
          <OptionCard
            key={option.id}
            option={option}
            selected={option.id === selectedId}
            onSelect={() => select(option.id)}
          />
        ))}
      </div>

      <RecommendationBox option={selectedOption} />

      <SensorStamp />

      <Button
        type="button"
        onClick={() => navigate({ to: "/epivevaiosi" })}
        className="h-14 w-full text-base font-semibold"
      >
        Συνέχεια
      </Button>
    </div>
  );
}
