import type { Alert } from "./types";

export const mockAlerts: Alert[] = [
  {
    id: "alert-1",
    type: "Rain",
    level: "HIGH",
    title: "Heavy Rainfall Warning",
    message:
      "Expect continuous heavy rainfall over the next 12 hours. Low-lying areas may experience localized flooding. Avoid unnecessary travel.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    location: "North Valley",
  },
  {
    id: "alert-2",
    type: "Flood",
    level: "CRITICAL",
    title: "River Cresting - Evacuation Recommended",
    message:
      "The main river is expected to crest its banks within 3 hours. Residents in Zone A (Riverside) should consider evacuating to higher ground immediately.",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    location: "Zone A (Riverside)",
  },
  {
    id: "alert-3",
    type: "Bridge",
    level: "MEDIUM",
    title: "Old Mill Bridge - Use Caution",
    message:
      "Water levels are rising near the Old Mill Bridge supports. The bridge remains open, but proceed with caution and observe weight limits.",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    location: "Old Mill Bridge",
  },
  {
    id: "alert-4",
    type: "Rain",
    level: "LOW",
    title: "Intermittent Showers",
    message:
      "Light to moderate showers are forecast for the afternoon. No significant impact is expected at this time.",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    location: "City-wide",
  },
];
