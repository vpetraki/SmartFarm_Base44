import { PLOT } from "@/lib/irrigation";

export default function SensorStamp() {
  return (
    <p className="text-center text-xs text-muted-foreground">
      Τελευταία ενημέρωση αισθητήρων: {PLOT.lastSensorUpdate}
    </p>
  );
}
