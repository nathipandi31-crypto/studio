import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const riskZones = [
  {
    id: "zone-a",
    name: "Zone A - Riverside",
    description:
      "Low-lying residential area adjacent to the river. Highly susceptible to flash floods.",
    path: "M 150,100 L 350,120 L 360,250 L 160,230 Z",
    color: "hsl(var(--destructive) / 0.4)",
  },
  {
    id: "zone-b",
    name: "Zone B - Old Town",
    description:
      "Area with poor drainage systems, prone to urban flooding during heavy rain.",
    path: "M 500,300 L 650,280 L 680,400 L 520,420 Z",
    color: "hsl(var(--accent) / 0.4)",
  },
  {
    id: "bridge-1",
    name: "Old Mill Bridge",
    description:
      "Aging infrastructure, vulnerable to damage from high water velocity.",
    path: "M 400,150 a 50 20 0 1 0 100 0 a 50 20 0 1 0 -100 0",
    color: "hsl(var(--primary) / 0.5)",
  },
];

export function MapView() {
  const mapImage = PlaceHolderImages.find((img) => img.id === "map-background");

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Risk Zone Map</CardTitle>
          <CardDescription>
            Visual representation of designated high-risk zones.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-hidden rounded-lg border">
            {mapImage && (
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                data-ai-hint={mapImage.imageHint}
                width={1200}
                height={800}
                className="h-auto w-full"
              />
            )}
            <svg
              viewBox="0 0 1200 800"
              className="absolute left-0 top-0 h-full w-full"
              aria-label="Map with risk zones"
            >
              {riskZones.map((zone) => (
                <path
                  key={zone.id}
                  d={zone.path}
                  fill={zone.color}
                  stroke="hsl(var(--card))"
                  strokeWidth="2"
                  className="cursor-pointer transition-opacity hover:opacity-80"
                  aria-label={zone.name}
                />
              ))}
            </svg>
          </div>
        </CardContent>
      </Card>
      <div className="space-y-4 lg:col-span-1">
        {riskZones.map((zone) => (
          <Card key={zone.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: zone.color }}
                  aria-hidden="true"
                />
                {zone.name}
              </CardTitle>
              <CardDescription className="pt-1 text-xs">
                {zone.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
