import { Outlet, createFileRoute } from "@tanstack/react-router";
import AppBar from "@/components/smartfarm/AppBar";
import { IrrigationProvider } from "@/components/smartfarm/IrrigationContext";

export const Route = createFileRoute("/_flow")({
  component: FlowLayout,
});

function FlowLayout() {
  return (
    <IrrigationProvider>
      <div className="min-h-screen bg-[#e9eee6]">
        <div className="mx-auto flex min-h-screen w-full max-w-[540px] flex-col bg-background shadow-[0_0_80px_rgba(16,45,30,0.10)]">
          <AppBar />
          <main className="flex-1 px-4 pb-10 pt-4">
            <Outlet />
          </main>
        </div>
      </div>
    </IrrigationProvider>
  );
}
