import { Sprout } from "lucide-react";

export default function AppBar() {
  return (
    <header className="sticky top-0 z-20 bg-primary text-primary-foreground">
      <div className="flex h-14 items-center gap-2 px-4">
        <Sprout className="h-5 w-5 text-primary-foreground/80" aria-hidden="true" />
        <span className="font-display text-[17px] font-semibold tracking-tight">SmartFarm</span>
      </div>
    </header>
  );
}
