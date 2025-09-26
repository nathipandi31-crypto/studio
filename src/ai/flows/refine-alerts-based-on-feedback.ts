'use server';

/**
 * @fileOverview This file defines a Genkit flow that refines alert generation based on community feedback.
 *
 * - refineAlertsBasedOnFeedback -  A function that takes alert feedback and refines future alerts.
 * - RefineAlertsBasedOnFeedbackInput - The input type for the refineAlertsBasedOnFeedback function.
 * - RefineAlertsBasedOnFeedbackOutput - The return type for the refineAlertsBasedOnFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineAlertsBasedOnFeedbackInputSchema = z.object({
  alertMessage: z.string().describe('The alert message that was sent to the community.'),
  feedback: z.string().describe('The feedback from community members on the alert message.'),
  historicalEvents: z.string().optional().describe('Historical events related to the alert.'),
  currentEnvironmentalData: z.string().describe('The environmental data that triggered the alert.'),
  configuredThresholds: z.string().describe('The configured thresholds used to generate the alert.'),
});
export type RefineAlertsBasedOnFeedbackInput = z.infer<typeof RefineAlertsBasedOnFeedbackInputSchema>;

const RefineAlertsBasedOnFeedbackOutputSchema = z.object({
  refinedThresholds: z.string().describe('The refined thresholds based on the feedback.'),
  refinedAlertGenerationStrategy: z.string().describe('The refined alert generation strategy based on the feedback.'),
});
export type RefineAlertsBasedOnFeedbackOutput = z.infer<typeof RefineAlertsBasedOnFeedbackOutputSchema>;

export async function refineAlertsBasedOnFeedback(
  input: RefineAlertsBasedOnFeedbackInput
): Promise<RefineAlertsBasedOnFeedbackOutput> {
  return refineAlertsBasedOnFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineAlertsBasedOnFeedbackPrompt',
  input: {schema: RefineAlertsBasedOnFeedbackInputSchema},
  output: {schema: RefineAlertsBasedOnFeedbackOutputSchema},
  prompt: `You are an expert system administrator responsible for improving the accuracy and reliability of a flood warning system.

  Based on the feedback from community members, you will refine the warning thresholds and alert generation strategy.

  Here's the information you have:
  - Alert Message: {{{alertMessage}}}
  - Community Feedback: {{{feedback}}}
  - Historical Events: {{{historicalEvents}}}
  - Current Environmental Data: {{{currentEnvironmentalData}}}
  - Configured Thresholds: {{{configuredThresholds}}}

  Consider the feedback and suggest refined thresholds and a refined alert generation strategy to improve the system's performance.

  Refined Thresholds:
  Refined Alert Generation Strategy: `,
});

const refineAlertsBasedOnFeedbackFlow = ai.defineFlow(
  {
    name: 'refineAlertsBasedOnFeedbackFlow',
    inputSchema: RefineAlertsBasedOnFeedbackInputSchema,
    outputSchema: RefineAlertsBasedOnFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
