import { PageHeader } from "@/components/page-header";
import { ThresholdConfig } from "@/components/settings/threshold-config";

export default function SettingsPage() {
  return (
    <div className="flex flex-1 flex-col p-4 md:p-6 lg:p-8">
      <PageHeader
        title="Settings"
        description="Configure alert thresholds and system preferences."
      />
      <div className="max-w-4xl">
        <ThresholdConfig />
      </div>
    </div>
  );
}
