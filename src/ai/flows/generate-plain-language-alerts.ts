'use server';
/**
 * @fileOverview Generates plain language alert messages based on environmental data,
 * historical events, and configured thresholds.
 *
 * - generatePlainLanguageAlert - A function that generates alert messages.
 * - GeneratePlainLanguageAlertInput - The input type for the generatePlainLanguageAlert function.
 * - GeneratePlainLanguageAlertOutput - The return type for the generatePlainLanguageAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlainLanguageAlertInputSchema = z.object({
  environmentalData: z
    .string()
    .describe('Current environmental data including rainfall and water levels.'),
  historicalEvents: z
    .string()
    .describe('A summary of relevant historical flood events.'),
  configuredThresholds: z
    .string()
    .describe(
      'User-configured thresholds for rainfall and water levels based on area-specific risk assessments.'
    ),
  recentNews: z.string().describe('Recent news related to weather events'),
});
export type GeneratePlainLanguageAlertInput = z.infer<
  typeof GeneratePlainLanguageAlertInputSchema
>;

const GeneratePlainLanguageAlertOutputSchema = z.object({
  alertMessage: z
    .string()
    .describe(
      'A plain-language alert message summarizing the risk and recommended actions.'
    ),
  alertLevel: z
    .enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
    .describe('The level of the alert.'),
});
export type GeneratePlainLanguageAlertOutput = z.infer<
  typeof GeneratePlainLanguageAlertOutputSchema
>;

export async function generatePlainLanguageAlert(
  input: GeneratePlainLanguageAlertInput
): Promise<GeneratePlainLanguageAlertOutput> {
  return generatePlainLanguageAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlainLanguageAlertPrompt',
  input: {schema: GeneratePlainLanguageAlertInputSchema},
  output: {schema: GeneratePlainLanguageAlertOutputSchema},
  prompt: `You are an AI assistant designed to generate plain-language alert messages for community members based on environmental data, historical events, configured thresholds, and recent news.

  Environmental Data: {{{environmentalData}}}
  Historical Events: {{{historicalEvents}}}
  Configured Thresholds: {{{configuredThresholds}}}
  Recent News: {{{recentNews}}}

  Analyze the provided data and generate a concise and actionable alert message. Escalate the warning level as necessary and provide guidance without overwhelming the recipient.

  Format the alert message in plain language that is easy to understand.
  The alert level should be one of LOW, MEDIUM, HIGH, or CRITICAL.
`,
});

const generatePlainLanguageAlertFlow = ai.defineFlow(
  {
    name: 'generatePlainLanguageAlertFlow',
    inputSchema: GeneratePlainLanguageAlertInputSchema,
    outputSchema: GeneratePlainLanguageAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
