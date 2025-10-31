'use server';

/**
 * @fileOverview This flow analyzes candidate CVs to extract key information.
 *
 * analyzeCandidateCv - A function that analyzes a candidate's CV and extracts key information.
 * AnalyzeCandidateCvInput - The input type for the analyzeCandidateCv function.
 * AnalyzeCandidateCvOutput - The return type for the analyzeCandidateCv function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCandidateCvInputSchema = z.object({
  cvDataUri: z
    .string()
    .describe(
      'The candidate CV as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type AnalyzeCandidateCvInput = z.infer<typeof AnalyzeCandidateCvInputSchema>;

const AnalyzeCandidateCvOutputSchema = z.object({
  name: z.string().describe('The name of the candidate.'),
  role: z.string().optional().describe('The desired or current role/position of the candidate (e.g., Desenvolvedora Frontend).'),
  email: z.string().optional().describe('The email of the candidate.'),
  phoneNumber: z.string().optional().describe('The phone number of the candidate.'),
  seniority: z.string().optional().describe('The seniority level of the candidate (e.g., Pleno, Senior, Junior).'),
  gender: z.string().optional().describe('The gender of the candidate.'),
  age: z.number().optional().describe('The age of the candidate.'),
  areaOfSpecialization: z.string().optional().describe('The main area of expertise (e.g., Tecnologia, Design, Gerenciamento).'),
  yearsOfExperience: z.number().optional().describe('The total years of professional experience.'),
  course: z.string().optional().describe('The main course the candidate studied (e.g., Ciência da Computação).'),
  skills: z.string().optional().describe('A comma-separated list of the candidate\'s main technical or soft skills.'),
  qualifications: z.string().optional().describe('The educational qualifications of the candidate (e.g., Bacharelado em Ciência da Computação - USP).'),
  languages: z.string().optional().describe('A comma-separated list of languages the candidate speaks and their proficiency (e.g., Português - Nativo, Inglês - Fluente).'),
  previousCompanies: z.string().optional().describe('A comma-separated list of the previous companies the candidate worked for.'),
  certifications: z.string().optional().describe('A comma-separated list of the candidate\'s certifications.'),
  experienceSummary: z.string().optional().describe('A brief summary of the candidate\'s professional experience.'),
});
export type AnalyzeCandidateCvOutput = z.infer<typeof AnalyzeCandidateCvOutputSchema>;

export async function analyzeCandidateCv(input: AnalyzeCandidateCvInput): Promise<AnalyzeCandidateCvOutput> {
  return analyzeCandidateCvFlow(input);
}

const analyzeCandidateCvPrompt = ai.definePrompt({
  name: 'analyzeCandidateCvPrompt',
  input: {schema: AnalyzeCandidateCvInputSchema},
  output: {schema: AnalyzeCandidateCvOutputSchema},
  prompt: `You are an expert HR assistant. Extract the following information from the CV provided. If certain information is not found, leave it blank. Provide skills, languages, previous companies, and certifications as comma-separated values.

    CV: {{media url=cvDataUri}}
`,
});

const analyzeCandidateCvFlow = ai.defineFlow(
  {
    name: 'analyzeCandidateCvFlow',
    inputSchema: AnalyzeCandidateCvInputSchema,
    outputSchema: AnalyzeCandidateCvOutputSchema,
  },
  async input => {
    const {output} = await analyzeCandidateCvPrompt(input);
    return output!;
  }
);
