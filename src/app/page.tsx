import { unstable_cache as cache } from 'next/cache';
import { getDailyAyah } from "@/lib/quran";
import { generateLesson } from "@/ai/flows/generate-lesson";
import type { GenerateLessonInput } from "@/ai/flows/generate-lesson";
import { ReflectionClient } from "@/components/reflection-client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

// Cache the lesson generation for a day
const getCachedLesson = cache(
    async (input: GenerateLessonInput) => {
        try {
            return await generateLesson(input);
        } catch (error) {
            console.error('Error generating lesson:', error);
            return {
                englishLesson: 'Sorry, we could not generate the lesson at this moment. Please try again later.',
                urduLesson: 'معذرت، ہم اس وقت سبق تیار نہیں کر سکے۔ براہ کرم بعد میں 다시 کوشش کریں۔'
            };
        }
    },
    ['daily-lesson'], // Cache key
    { revalidate: 86400 } // Revalidate every 24 hours
);


export default async function Home() {
    const ayahData = await getDailyAyah();

    if (!ayahData) {
        return (
            <div className="flex min-h-screen items-center justify-center p-4">
                <Alert variant="destructive" className="max-w-md">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    Could not load the daily Ayah. Please try refreshing the page.
                  </AlertDescription>
                </Alert>
            </div>
        );
    }

    const lessonData = await getCachedLesson({
        dailyAyah: ayahData.arabic.text,
        englishTranslation: ayahData.english.text,
        urduTranslation: ayahData.urdu.text,
    });
    
    return <ReflectionClient initialAyahData={ayahData} initialLessonData={lessonData} />;
}
