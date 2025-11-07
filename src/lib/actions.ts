'use server';

import { analyzeCandidateCv, AnalyzeCandidateCvOutput } from '@/ai/flows/analyze-candidate-cv';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const CvAnalysisSchema = z.object({
  cvFile: z.instanceof(File),
});

type State = {
  success: boolean;
  message: string;
  data?: AnalyzeCandidateCvOutput;
};

// A helper function to convert a File to a Data URI
async function fileToDataUri(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const base64 = buffer.toString('base64');
  const mimeType = file.type;
  return `data:${mimeType};base64,${base64}`;
}


export async function analyzeCvAction(prevState: State, formData: FormData): Promise<State> {
  try {
    const validatedFields = CvAnalysisSchema.safeParse({
      cvFile: formData.get('cvFile'),
    });

    if (!validatedFields.success) {
      return { success: false, message: 'Invalid form data.' };
    }

    const { cvFile } = validatedFields.data;
    if (!cvFile || cvFile.size === 0) {
      return { success: false, message: 'CV file is required.' };
    }
    
    const cvDataUri = await fileToDataUri(cvFile);
    
    const analysisResult = await analyzeCandidateCv({ cvDataUri });

    if (!analysisResult) {
      return { success: false, message: 'Failed to analyze CV.' };
    }

    // No revalidation needed for non-persistent data
    // revalidatePath('/dashboard/candidates'); 
    return { success: true, message: 'CV analyzed successfully.', data: analysisResult };
  } catch (error) {
    console.error('Error analyzing CV:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, message: errorMessage };
  }
}
