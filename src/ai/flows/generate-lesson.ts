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
  englishLesson: z.string().describe('A structured lesson in English based on the daily Ayah.'),
  urduLesson: z.string().describe('A structured lesson in Urdu based on the daily Ayah.'),
});
export type GenerateLessonOutput = z.infer<typeof GenerateLessonOutputSchema>;

export async function generateLesson(input: GenerateLessonInput): Promise<GenerateLessonOutput> {
  return generateLessonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLessonPrompt',
  input: {schema: GenerateLessonInputSchema},
  output: {schema: GenerateLessonOutputSchema},
  prompt: `You are an AI assistant designed to provide guidance based on a daily Ayah from the Quran.

  Daily Ayah (Arabic): {{{dailyAyah}}}
  English Translation: {{{englishTranslation}}}
  Urdu Translation: {{{urduTranslation}}}

  Based on the Ayah provided, generate two separate lessons, one in English and one in Urdu.

  For each language, answer the following two questions directly and concisely:
  1.  **What This Ayah Teaches Us:** Explain the core moral and lesson from this verse.
  2.  **What You Should Do:** Provide clear, actionable steps that a person should take based on these teachings.
  
  Do not provide a general explanation or context of the Ayah. Focus only on the moral and the actions.

  Structure the output for each language with the specified bolded headings.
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
