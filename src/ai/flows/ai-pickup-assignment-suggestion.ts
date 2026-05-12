'use server';
/**
 * @fileOverview An AI agent for suggesting collector assignments to pickup requests.
 *
 * - aiPickupAssignmentSuggestion - A function that handles the AI-powered collector assignment suggestion process.
 * - AiPickupAssignmentSuggestionInput - The input type for the aiPickupAssignmentSuggestion function.
 * - AiPickupAssignmentSuggestionOutput - The return type for the aiPickupAssignmentSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPickupAssignmentSuggestionInputSchema = z.object({
  pickupRequest: z.object({
    requestId: z.string().describe('Unique identifier for the pickup request.'),
    location: z.string().describe('The physical address or coordinates of the pickup location.'),
    wasteType: z.string().describe('The type of waste to be picked up (e.g., plastic, paper, metal, mixed).'),
    estimatedWeightKg: z.number().describe('The estimated weight of the waste in kilograms.'),
    pickupDateTime: z.string().describe('The scheduled date and time for the pickup (ISO 8601 format).'),
  }).describe('Details of the pending pickup request.'),
  availableCollectors: z.array(z.object({
    collectorId: z.string().describe('Unique identifier for the collector.'),
    name: z.string().describe('The name of the collector.'),
    currentLocation: z.string().describe('The current physical address or coordinates of the collector.'),
    availabilityStatus: z.enum(['available', 'on_pickup', 'unavailable']).describe('The current availability status of the collector.'),
    currentPickupVolumeKg: z.number().describe('The total estimated weight of waste currently assigned to the collector.'),
  })).describe('A list of available collectors with their details.'),
});
export type AiPickupAssignmentSuggestionInput = z.infer<typeof AiPickupAssignmentSuggestionInputSchema>;

const AiPickupAssignmentSuggestionOutputSchema = z.object({
  suggestedCollectorId: z.string().describe('The ID of the collector suggested for the pickup.'),
  reason: z.string().describe('A brief explanation for why this collector was suggested.'),
});
export type AiPickupAssignmentSuggestionOutput = z.infer<typeof AiPickupAssignmentSuggestionOutputSchema>;

export async function aiPickupAssignmentSuggestion(input: AiPickupAssignmentSuggestionInput): Promise<AiPickupAssignmentSuggestionOutput> {
  return aiPickupAssignmentSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pickupAssignmentSuggestionPrompt',
  input: {schema: AiPickupAssignmentSuggestionInputSchema},
  output: {schema: AiPickupAssignmentSuggestionOutputSchema},
  prompt: `You are an AI assistant specialized in logistics for waste management. Your task is to suggest the best collector for a given pickup request from a list of available collectors. Consider their current location, availability, and current pickup volume to make the most efficient assignment. Always prioritize collectors marked as "available". If multiple collectors are available, favor those geographically closer to the pickup location and with lower current pickup volumes to balance the workload.

Pickup Request Details:
- Request ID: {{{pickupRequest.requestId}}}
- Location: {{{pickupRequest.location}}}
- Waste Type: {{{pickupRequest.wasteType}}}
- Estimated Weight: {{{pickupRequest.estimatedWeightKg}}} kg
- Pickup Date/Time: {{{pickupRequest.pickupDateTime}}}

Available Collectors:
{{#each availableCollectors}}
- Collector ID: {{{collectorId}}}
- Name: {{{name}}}
- Current Location: {{{currentLocation}}}
- Availability Status: {{{availabilityStatus}}}
- Current Pickup Volume: {{{currentPickupVolumeKg}}} kg
{{/each}}

Based on the above information, suggest the most suitable collector's ID and provide a brief reason for your suggestion.`,
});

const aiPickupAssignmentSuggestionFlow = ai.defineFlow(
  {
    name: 'aiPickupAssignmentSuggestionFlow',
    inputSchema: AiPickupAssignmentSuggestionInputSchema,
    outputSchema: AiPickupAssignmentSuggestionOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('AI did not return a valid suggestion.');
    }
    return output;
  }
);
