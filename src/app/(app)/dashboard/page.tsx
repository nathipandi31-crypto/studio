import { PageHeader } from "@/components/page-header";
import { AlertCard } from "@/components/dashboard/alert-card";
import { mockAlerts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { AlertPrioritizationTool } from "@/components/dashboard/alert-prioritization-tool";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col p-4 md:p-6 lg:p-8">
      <PageHeader
        title="Dashboard"
        description="Aggregated alerts and environmental data overview."
      >
        <Button>Refresh Data</Button>
      </PageHeader>
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Active Alerts</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {mockAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>

        <Separator />

        <AlertPrioritizationTool />
      </div>
    </div>
  );
}
