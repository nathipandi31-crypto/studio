"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CloudRain,
  Waves,
  Landmark,
  Clock,
  MapPin,
  MessageSquarePlus,
} from "lucide-react";
import type { Alert, AlertLevel } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import { FeedbackDialog } from "./feedback-dialog";

const alertIcons: Record<Alert["type"], React.ElementType> = {
  Rain: CloudRain,
  Flood: Waves,
  Bridge: Landmark,
};

const alertLevelVariants: Record<AlertLevel, BadgeProps["variant"]> = {
  LOW: "secondary",
  MEDIUM: "default",
  HIGH: "accent",
  CRITICAL: "destructive",
};

export function AlertCard({ alert }: { alert: Alert }) {
  const Icon = alertIcons[alert.type];
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Icon className="size-5" />
                {alert.title}
              </CardTitle>
              <CardDescription className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3" />
                  {formatDistanceToNow(new Date(alert.timestamp), {
                    addSuffix: true,
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3" />
                  {alert.location}
                </span>
              </CardDescription>
            </div>
            <Badge variant={alertLevelVariants[alert.level]}>
              {alert.level}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm">{alert.message}</p>
        </CardContent>
        <CardFooter className="flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            Sent via Dashboard, SMS, Voice Call
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFeedbackDialogOpen(true)}
          >
            <MessageSquarePlus />
            Provide Feedback
          </Button>
        </CardFooter>
      </Card>
      <FeedbackDialog
        open={feedbackDialogOpen}
        onOpenChange={setFeedbackDialogOpen}
        alert={alert}
      />
    </>
  );
}
