'use server';

import { generatePersonalizedInsights } from '@/ai/flows/generate-personalized-insights';
import type { PersonalizedInsightsInput } from '@/ai/flows/generate-personalized-insights';

export async function getPersonalizedInsightsAction(input: PersonalizedInsightsInput) {
  try {
    const result = await generatePersonalizedInsights(input);
    return result;
  } catch (error) {
    console.error('Error generating personalized insights:', error);
    return { insights: 'Sorry, we could not generate insights at this moment. Please try again later.' };
  }
}
