import { ShieldCheck } from "lucide-react";

export function AppLogo() {
  return (
    <div className="flex items-center gap-2">
      <ShieldCheck className="h-6 w-6 text-primary" />
      <h1 className="text-xl font-bold tracking-tight text-foreground">
        WeatherWise Sentinel
      </h1>
    </div>
  );
}
