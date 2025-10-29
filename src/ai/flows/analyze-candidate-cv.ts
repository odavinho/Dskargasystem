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
  age: z.number().optional().describe('The age of the candidate.'),
  qualifications: z.string().optional().describe('The educational qualifications of the candidate.'),
  course: z.string().optional().describe('The course the candidate studied.'),
  address: z.string().optional().describe('The address of the candidate.'),
  skills: z.string().optional().describe('The skills of the candidate.'),
  certifications: z.string().optional().describe('The certifications or professional courses of the candidate.'),
  previousCompanies: z.string().optional().describe('The previous companies the candidate worked for.'),
  areaOfSpecialization: z.string().optional().describe('The area of specialization of the candidate according to the CV.'),
  workExperience: z.string().optional().describe('The work experience of the candidate.'),
  phoneNumber: z.string().optional().describe('The phone number of the candidate.'),
  email: z.string().optional().describe('The email of the candidate.'),
});
export type AnalyzeCandidateCvOutput = z.infer<typeof AnalyzeCandidateCvOutputSchema>;

export async function analyzeCandidateCv(input: AnalyzeCandidateCvInput): Promise<AnalyzeCandidateCvOutput> {
  return analyzeCandidateCvFlow(input);
}

const analyzeCandidateCvPrompt = ai.definePrompt({
  name: 'analyzeCandidateCvPrompt',
  input: {schema: AnalyzeCandidateCvInputSchema},
  output: {schema: AnalyzeCandidateCvOutputSchema},
  prompt: `You are an expert HR assistant. Extract the following information from the CV provided. If certain information is not found, leave it blank.

    Name:
    Age:
    Qualifications:
    Course:
    Address:
    Skills:
    Certifications or professional courses:
    Previous companies:
    Area of specialization:
    Work experience:
    Phone number:
    Email:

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
