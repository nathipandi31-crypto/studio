export type AlertLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface Alert {
  id: string;
  type: "Rain" | "Flood" | "Bridge";
  level: AlertLevel;
  title: string;
  message: string;
  timestamp: string;
  location: string;
}
