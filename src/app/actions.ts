'use server';

import { generateLesson } from '@/ai/flows/generate-lesson';
import type { GenerateLessonInput } from '@/ai/flows/generate-lesson';

export async function getLessonAction(input: GenerateLessonInput) {
  try {
    const result = await generateLesson(input);
    return result;
  } catch (error) {
    console.error('Error generating lesson:', error);
    return { lesson: 'Sorry, we could not generate the lesson at this moment. Please try again later.' };
  }
}
