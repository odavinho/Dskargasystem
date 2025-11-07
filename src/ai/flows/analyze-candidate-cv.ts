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
  name: z.string().describe('The full name of the candidate.'),
  role: z.string().optional().describe('The desired or current role/position of the candidate (e.g., "Frontend Developer").'),
  email: z.string().optional().describe('The candidate\'s email address.'),
  phoneNumber: z.string().optional().describe('The candidate\'s phone number.'),
  seniority: z.string().optional().describe('The candidate\'s seniority level (e.g., "Pleno", "Senior", "Junior").'),
  gender: z.string().optional().describe('The candidate\'s gender.'),
  age: z.number().optional().describe('The candidate\'s age.'),
  areaOfSpecialization: z.string().optional().describe('The main area of expertise (e.g., "Technology", "Design", "Management").'),
  yearsOfExperience: z.number().optional().describe('The total years of professional experience.'),
  course: z.string().optional().describe('The main course or academic degree the candidate has (e.g., "Computer Science").'),
  skills: z.string().optional().describe('A comma-separated list of the candidate\'s main technical or soft skills.'),
  qualifications: z.string().optional().describe('A summary of the candidate\'s educational qualifications (e.g., "Bachelor\'s in Computer Science - USP").'),
  languages: z.string().optional().describe('A comma-separated list of languages the candidate speaks and their proficiency level (e.g., "Portuguese - Native", "English - Fluent").'),
  previousCompanies: z.string().optional().describe('A comma-separated list of the previous companies where the candidate has worked.'),
  certifications: z.string().optional().describe('A comma-separated list of the candidate\'s relevant certifications.'),
  experienceSummary: z.string().optional().describe('A brief summary of the candidate\'s professional experience and key achievements.'),
});
export type AnalyzeCandidateCvOutput = z.infer<typeof AnalyzeCandidateCvOutputSchema>;

export async function analyzeCandidateCv(input: AnalyzeCandidateCvInput): Promise<AnalyzeCandidateCvOutput> {
  return analyzeCandidateCvFlow(input);
}

const analyzeCandidateCvPrompt = ai.definePrompt({
  name: 'analyzeCandidateCvPrompt',
  input: {schema: AnalyzeCandidateCvInputSchema},
  output: {schema: AnalyzeCandidateCvOutputSchema},
  prompt: `You are an expert HR assistant responsible for screening resumes. Your task is to extract key information from the provided CV.

Analyze the document and fill in the following fields. If a piece of information is not available in the CV, leave the corresponding field blank. For fields like skills, languages, previous companies, and certifications, provide the values as a comma-separated list.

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
