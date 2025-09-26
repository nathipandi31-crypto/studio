"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Loader2 } from "lucide-react";
import {
  generatePlainLanguageAlert,
  type GeneratePlainLanguageAlertOutput,
} from "@/ai/flows/generate-plain-language-alerts";
import { useToast } from "@/hooks/use-toast";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { AlertLevel } from "@/lib/types";

const alertLevelVariants: Record<AlertLevel, BadgeProps["variant"]> = {
  LOW: "secondary",
  MEDIUM: "default",
  HIGH: "accent",
  CRITICAL: "destructive",
};

export function AlertPrioritizationTool() {
  const [environmentalData, setEnvironmentalData] = useState(
    "Rainfall at 35mm/hour, rising. River level at 2.8 meters."
  );
  const [historicalEvents, setHistoricalEvents] = useState(
    "Last year, river level at 3.2 meters caused major flooding in Zone A."
  );
  const [configuredThresholds, setConfiguredThresholds] = useState(
    "High alert for rainfall > 30mm/hour or river level > 2.5 meters."
  );
  const [recentNews, setRecentNews] = useState(
    "Neighboring district reports flash floods from the same weather system."
  );

  const [isLoading, setIsLoading] = useState(false);
  const [generatedAlert, setGeneratedAlert] =
    useState<GeneratePlainLanguageAlertOutput | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedAlert(null);
    try {
      const result = await generatePlainLanguageAlert({
        environmentalData,
        historicalEvents,
        configuredThresholds,
        recentNews,
      });
      setGeneratedAlert(result);
    } catch (error) {
      console.error("Error generating alert:", error);
      toast({
        variant: "destructive",
        title: "Failed to generate alert",
        description: "The AI service may be unavailable. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Alert Prioritization Tool</CardTitle>
        <CardDescription>
          Test the AI by providing contextual data to generate a
          plain-language alert.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-4">
          <div>
            <Label htmlFor="env-data">Environmental Data</Label>
            <Textarea
              id="env-data"
              value={environmentalData}
              onChange={(e) => setEnvironmentalData(e.target.value)}
              rows={4}
            />
          </div>
          <div>
            <Label htmlFor="hist-events">Historical Events</Label>
            <Textarea
              id="hist-events"
              value={historicalEvents}
              onChange={(e) => setHistoricalEvents(e.target.value)}
              rows={4}
            />
          </div>
        </div>
        <div className="grid gap-4">
          <div>
            <Label htmlFor="thresholds">Configured Thresholds</Label>
            <Textarea
              id="thresholds"
              value={configuredThresholds}
              onChange={(e) => setConfiguredThresholds(e.target.value)}
              rows={4}
            />
          </div>
          <div>
            <Label htmlFor="news">Recent News</Label>
            <Textarea
              id="news"
              value={recentNews}
              onChange={(e) => setRecentNews(e.target.value)}
              rows={4}
            />
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <Button onClick={handleGenerate} disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Generate Alert
        </Button>
        {generatedAlert && (
          <Alert className="w-full">
            <Terminal className="h-4 w-4" />
            <div className="flex items-start justify-between">
              <AlertTitle>Generated AI Alert</AlertTitle>
              <Badge variant={alertLevelVariants[generatedAlert.alertLevel]}>
                {generatedAlert.alertLevel}
              </Badge>
            </div>
            <AlertDescription>
              {generatedAlert.alertMessage}
            </AlertDescription>
          </Alert>
        )}
      </CardFooter>
    </Card>
  );
}
