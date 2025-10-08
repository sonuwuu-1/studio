'use server';

import { generateLesson } from '@/ai/flows/generate-lesson';
import type { GenerateLessonInput, GenerateLessonOutput } from '@/ai/flows/generate-lesson';

export async function getLessonAction(input: GenerateLessonInput): Promise<GenerateLessonOutput> {
  try {
    const result = await generateLesson(input);
    return result;
  } catch (error) {
    console.error('Error generating lesson:', error);
    return { 
      englishLesson: 'Sorry, we could not generate the lesson at this moment. Please try again later.',
      urduLesson: 'معذرت، ہم اس وقت سبق تیار نہیں کر سکے۔ براہ کرم بعد میں 다시 کوشش کریں۔'
     };
  }
}
