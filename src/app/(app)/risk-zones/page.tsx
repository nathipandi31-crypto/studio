import { PageHeader } from "@/components/page-header";
import { MapView } from "@/components/risk-zones/map-view";

export default function RiskZonesPage() {
  return (
    <div className="flex flex-1 flex-col p-4 md:p-6 lg:p-8">
      <PageHeader
        title="Risk Zones"
        description="Manage and view designated high-risk areas."
      />
      <MapView />
    </div>
  );
}
