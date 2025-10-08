'use server';

/**
 * @fileOverview A flow to generate a lesson based on the daily Ayah.
 *
 * - generateLesson - A function that generates a lesson.
 * - GenerateLessonInput - The input type for the generateLesson function.
 * - GenerateLessonOutput - The return type for the generateLesson function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLessonInputSchema = z.object({
  dailyAyah: z.string().describe('The daily Ayah in Arabic.'),
  englishTranslation: z.string().describe('The English translation of the daily Ayah.'),
  urduTranslation: z.string().describe('The Urdu translation of the daily Ayah.'),
});
export type GenerateLessonInput = z.infer<typeof GenerateLessonInputSchema>;

const GenerateLessonOutputSchema = z.object({
  lesson: z.string().describe('A structured lesson based on the daily Ayah.'),
});
export type GenerateLessonOutput = z.infer<typeof GenerateLessonOutputSchema>;

export async function generateLesson(input: GenerateLessonInput): Promise<GenerateLessonOutput> {
  return generateLessonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLessonPrompt',
  input: {schema: GenerateLessonInputSchema},
  output: {schema: GenerateLessonOutputSchema},
  prompt: `You are an AI assistant designed to provide a structured lesson based on a daily Ayah from the Quran.

  Daily Ayah (Arabic): {{{dailyAyah}}}
  English Translation: {{{englishTranslation}}}
  Urdu Translation: {{{urduTranslation}}}

  Based on the daily Ayah, provide a structured lesson. The lesson should include the following sections:
  1.  **Context of the Ayah:** Briefly explain the circumstances under which the Ayah was revealed, if known.
  2.  **Key Takeaways:** List the main points and wisdom that can be derived from the verse.
  3.  **Application in Daily Life:** Provide practical examples of how to apply the teachings of the Ayah in everyday life.
  
  Format the output clearly with headings for each section. The tone should be educational and inspiring.
  `,
});

const generateLessonFlow = ai.defineFlow(
  {
    name: 'generateLessonFlow',
    inputSchema: GenerateLessonInputSchema,
    outputSchema: GenerateLessonOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
