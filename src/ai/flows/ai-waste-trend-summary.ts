'use server';
/**
 * @fileOverview This file provides an AI-powered flow to summarize waste collection trends.
 *
 * - summarizeWasteTrends - A function that generates a summary of waste collection data.
 * - WasteTrendSummaryInput - The input type for the summarizeWasteTrends function.
 * - WasteTrendSummaryOutput - The return type for the summarizeWasteTrends function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WastePickupRecordSchema = z.object({
  id: z.string().describe('Unique identifier for the pickup record.'),
  userId: z.string().describe('Identifier of the user who scheduled the pickup.'),
  wasteType: z.enum(['plastic', 'paper', 'metal', 'mixed']).describe('Type of waste collected.'),
  estimatedWeightKg: z.number().positive().describe('Estimated weight of the waste in kilograms.'),
  pickupDate: z.string().datetime().describe('ISO string representing the scheduled pickup date and time.'),
  status: z.enum(['pending', 'assigned', 'completed']).describe('Current status of the pickup request.'),
  completedAt: z.string().datetime().optional().describe('ISO string representing the actual completion date and time of the pickup.'),
});

const WasteTrendSummaryInputSchema = z.object({
  wasteData: z.array(WastePickupRecordSchema).describe('An array of waste pickup records for analysis.'),
});
export type WasteTrendSummaryInput = z.infer<typeof WasteTrendSummaryInputSchema>;

const WasteTrendSummaryOutputSchema = z.object({
  summary: z.string().describe('An AI-generated summary of waste collection trends, key insights, and anomalies.'),
});
export type WasteTrendSummaryOutput = z.infer<typeof WasteTrendSummaryOutputSchema>;

export async function summarizeWasteTrends(input: WasteTrendSummaryInput): Promise<WasteTrendSummaryOutput> {
  return summarizeWasteTrendsFlow(input);
}

const summarizeWasteTrendsPrompt = ai.definePrompt({
  name: 'summarizeWasteTrendsPrompt',
  input: { schema: WasteTrendSummaryInputSchema },
  output: { schema: WasteTrendSummaryOutputSchema },
  prompt: `You are an AI assistant specialized in analyzing waste collection data. Your task is to analyze the provided waste collection records and generate a concise summary of key trends, insights, and anomalies.\n\nFocus on:\n1. Overall waste collection volume and trends over time (e.g., daily, weekly, monthly).\n2. Proportions and trends of different waste types (plastic, paper, metal, mixed).\n3. Any significant increases or decreases in collection volumes or specific waste types.\n4. Identification of any unusual patterns or anomalies in the data (e.g., sudden spikes or drops, unexpected waste type ratios).\n5. Potential operational insights based on the collection patterns, such as busiest pickup days or waste types.\n\nProvide the summary in a clear, easy-to-read, and structured format. If no data is provided, state that.\n\nWaste Collection Data:\n{{#if wasteData}}\n  {{#each wasteData}}\n    - ID: {{this.id}}, User: {{this.userId}}, Type: {{this.wasteType}}, Weight: {{this.estimatedWeightKg}}kg, Date: {{this.pickupDate}}, Status: {{this.status}}\n  {{/each}}\n{{else}}\n  No waste data provided.\n{{/if}}`,
});

const summarizeWasteTrendsFlow = ai.defineFlow(
  {
    name: 'summarizeWasteTrendsFlow',
    inputSchema: WasteTrendSummaryInputSchema,
    outputSchema: WasteTrendSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await summarizeWasteTrendsPrompt(input);
    return output!;
  }
);
