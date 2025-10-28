'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest an area of specialization for a candidate based on the content of their CV.
 *
 * - suggestCvSpecialization - A function that takes CV text as input and returns a suggested area of specialization.
 * - SuggestCvSpecializationInput - The input type for the suggestCvSpecialization function.
 * - SuggestCvSpecializationOutput - The return type for the suggestCvSpecialization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCvSpecializationInputSchema = z.object({
  cvText: z.string().describe('The text content of the candidate CV.'),
});
export type SuggestCvSpecializationInput = z.infer<typeof SuggestCvSpecializationInputSchema>;

const SuggestCvSpecializationOutputSchema = z.object({
  suggestedArea: z.string().describe('The suggested area of specialization for the candidate.'),
});
export type SuggestCvSpecializationOutput = z.infer<typeof SuggestCvSpecializationOutputSchema>;

export async function suggestCvSpecialization(input: SuggestCvSpecializationInput): Promise<SuggestCvSpecializationOutput> {
  return suggestCvSpecializationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCvSpecializationPrompt',
  input: {schema: SuggestCvSpecializationInputSchema},
  output: {schema: SuggestCvSpecializationOutputSchema},
  prompt: `You are an expert recruiter. Given the text of a CV, suggest an area of specialization for the candidate.

CV Text: {{{cvText}}}

Suggested Area of Specialization:`, 
});

const suggestCvSpecializationFlow = ai.defineFlow(
  {
    name: 'suggestCvSpecializationFlow',
    inputSchema: SuggestCvSpecializationInputSchema,
    outputSchema: SuggestCvSpecializationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
