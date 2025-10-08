'use server';

/**
 * @fileOverview A flow to generate personalized insights based on user's past reflections and the daily Ayah.
 *
 * - generatePersonalizedInsights - A function that generates personalized insights.
 * - PersonalizedInsightsInput - The input type for the generatePersonalizedInsights function.
 * - PersonalizedInsightsOutput - The return type for the generatePersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedInsightsInputSchema = z.object({
  dailyAyah: z.string().describe('The daily Ayah in Arabic.'),
  englishTranslation: z.string().describe('The English translation of the daily Ayah.'),
  urduTranslation: z.string().describe('The Urdu translation of the daily Ayah.'),
  pastReflections: z.array(z.string()).describe('An array of the user\'s past reflections.'),
});
export type PersonalizedInsightsInput = z.infer<typeof PersonalizedInsightsInputSchema>;

const PersonalizedInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights based on the daily Ayah and past reflections.'),
});
export type PersonalizedInsightsOutput = z.infer<typeof PersonalizedInsightsOutputSchema>;

export async function generatePersonalizedInsights(input: PersonalizedInsightsInput): Promise<PersonalizedInsightsOutput> {
  return generatePersonalizedInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedInsightsPrompt',
  input: {schema: PersonalizedInsightsInputSchema},
  output: {schema: PersonalizedInsightsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized insights based on the daily Ayah and the user's past reflections.

  Daily Ayah (Arabic): {{{dailyAyah}}}
  English Translation: {{{englishTranslation}}}
  Urdu Translation: {{{urduTranslation}}}

  Past Reflections:
  {{#each pastReflections}}
  - {{{this}}}
  {{/each}}

  Based on the daily Ayah and the user's past reflections, provide personalized insights that can help the user gain a deeper understanding and connection to the Quranic teachings.
  Focus on key themes, potential applications in daily life, and connections to the user's previous thoughts and feelings.
  Keep the insights concise and easy to understand.
  `,
});

const generatePersonalizedInsightsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedInsightsFlow',
    inputSchema: PersonalizedInsightsInputSchema,
    outputSchema: PersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
