import { createContext, useContext, useMemo, useState } from "react";
import { DEFAULT_OPTION_ID, getOption } from "@/lib/irrigation";

const IrrigationContext = createContext(null);

export function IrrigationProvider({ children }) {
  const [selectedId, setSelectedId] = useState(DEFAULT_OPTION_ID);
  const [confirmedId, setConfirmedId] = useState(null);

  const value = useMemo(
    () => ({
      selectedId,
      selectedOption: getOption(selectedId),
      isConfirmed: confirmedId === selectedId,
      select(id) {
        setSelectedId(id);
        setConfirmedId(null);
      },
      confirm() {
        setConfirmedId(selectedId);
      },
      cancel() {
        setConfirmedId(null);
      },
    }),
    [selectedId, confirmedId]
  );

  return <IrrigationContext.Provider value={value}>{children}</IrrigationContext.Provider>;
}

export function useIrrigation() {
  const context = useContext(IrrigationContext);
  if (!context) {
    throw new Error("useIrrigation must be used within IrrigationProvider");
  }
  return context;
}
