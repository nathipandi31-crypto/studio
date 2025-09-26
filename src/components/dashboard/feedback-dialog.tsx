"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { refineAlertsBasedOnFeedback } from "@/ai/flows/refine-alerts-based-on-feedback";
import type { Alert } from "@/lib/types";
import { useState } from "react";
import { Loader2 } from "lucide-react";

interface FeedbackDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  alert: Alert;
}

export function FeedbackDialog({
  open,
  onOpenChange,
  alert,
}: FeedbackDialogProps) {
  const { toast } = useToast();
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!feedback.trim()) {
      toast({
        variant: "destructive",
        title: "Feedback cannot be empty",
        description: "Please provide some feedback before submitting.",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const mockAiInput = {
        alertMessage: alert.message,
        feedback: feedback,
        currentEnvironmentalData: "Rainfall: 50mm/hr, River Level: 3.5m",
        configuredThresholds:
          "Rainfall > 40mm/hr = HIGH, River Level > 3m = HIGH",
      };

      const result = await refineAlertsBasedOnFeedback(mockAiInput);

      toast({
        title: "Thank you for your feedback!",
        description: (
          <div className="text-xs">
            <p className="font-semibold">AI Suggestion:</p>
            <p>Strategy: {result.refinedAlertGenerationStrategy}</p>
            <p>Thresholds: {result.refinedThresholds}</p>
          </div>
        ),
        duration: 9000,
      });
      setFeedback("");
      onOpenChange(false);
    } catch (error) {
      console.error("Error refining alerts:", error);
      toast({
        variant: "destructive",
        title: "Error submitting feedback",
        description: "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Provide Feedback on Alert</DialogTitle>
          <DialogDescription>
            Your feedback helps us improve alert accuracy. How was this alert?
            Was it timely, clear, and relevant?
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="feedback-message">Your Feedback</Label>
            <Textarea
              id="feedback-message"
              placeholder="e.g., The river level was higher than the alert suggested..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Feedback
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
