"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Loader2,
  Moon,
  Star,
  Sun,
} from "lucide-react";

import type { FullAyahData } from "@/lib/types";
import type { GenerateLessonOutput } from "@/ai/flows/generate-lesson";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "./ui/button";

function TafsirContent({ content }: { content: string | null }) {
  if (!content) return null;

  const parseSection = (title: string, isUrdu = false) => {
    const boldPattern = `(?:\\*\\*|<b>)${title}(?:\\*\\*|</b>):?`;
    // This regex looks for the title (bolded) and captures content until the next bolded title or end of string.
    const regex = new RegExp(`${boldPattern}([\\s\\S]*?)(?=(?:\\*\\*|<b>)|$)`, 'i');
    let match = content.match(regex);
    
    // Fallback: if the AI doesn't use bold, just split by the plain title string.
    if ((!match || !match[1]) && content.includes(title)) {
        const parts = content.split(title);
        if (parts.length > 1) {
            let subsequentText = parts[1];
            if (subsequentText.startsWith(':')) {
                subsequentText = subsequentText.substring(1);
            }
            
            // Determine the next title to split by
            let nextTitle;
            if (isUrdu) {
                nextTitle = title.includes("سکھاتی ہے") ? "آپ کو کیا کرنا چاہئے" : null;
            } else {
                nextTitle = title.includes("Teaches Us") ? "What You Should Do" : null;
            }

            if (nextTitle && subsequentText.includes(nextTitle)) {
                return subsequentText.split(nextTitle)[0].trim();
            }
            return subsequentText.trim();
        }
    }
    
    return match ? match[1].trim().replace(/<\/?b>/g, '') : null;
  };

  const teachesUsTitle = "What This Ayah Teaches Us";
  const whatToDoTitle = "What You Should Do";
  
  const teachesUsContent = parseSection(teachesUsTitle);
  const whatToDoContent = parseSection(whatToDoTitle);
  
  const urduTeachesUsTitle = "یہ آیت ہمیں کیا سکھاتی ہے";
  const urduWhatToDoTitle = "آپ کو کیا کرنا چاہئے";

  const urduTeachesUsContent = parseSection(urduTeachesUsTitle, true);
  const urduWhatToDoContent = parseSection(urduWhatToDoTitle, true);


  if (teachesUsContent && whatToDoContent) {
    return (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg mb-2 text-primary">{teachesUsTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: teachesUsContent.replace(/\n/g, '<br />') }} />
        </div>
        <div className="pt-2">
          <h3 className="font-bold text-lg mb-2 text-primary">{whatToDoTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: whatToDoContent.replace(/\n/g, '<br />') }} />
        </div>
      </div>
    );
  }

  if (urduTeachesUsContent && urduWhatToDoContent) {
    return (
      <div className="space-y-4" dir="rtl">
        <div>
          <h3 className="font-bold text-lg mb-2 text-primary">{urduTeachesUsTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: urduTeachesUsContent.replace(/\n/g, '<br />') }} />
        </div>
        <div className="pt-2">
          <h3 className="font-bold text-lg mb-2 text-primary">{urduWhatToDoTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: urduWhatToDoContent.replace(/\n/g, '<br />') }} />
        </div>
      </div>
    );
  }

  // Fallback for old format or if parsing fails
  return <p dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }} />;
}

export function ReflectionClient({
  initialAyahData,
  initialLessonData,
}: {
  initialAyahData: FullAyahData;
  initialLessonData: GenerateLessonOutput;
}) {

  const [lesson] = useState({
    loading: false,
    data: {
      english: initialLessonData.englishLesson,
      urdu: initialLessonData.urduLesson
    },
  });
  const { theme, setTheme } = useTheme();


  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:h-20">
          <div className="flex items-center gap-2 md:gap-3">
            <Star className="h-6 w-6 text-primary md:h-8 md:w-8" />
            <h1 className="font-headline text-xl font-bold text-primary md:text-3xl">
              Daily Ayah Reflections
            </h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </header>

      <main>
        <div className="container mx-auto max-w-4xl space-y-8 px-4 pb-12 pt-4 md:pt-8">
          <Card className="overflow-hidden shadow-lg">
            <CardHeader className="bg-primary/5">
              <CardTitle className="font-headline text-2xl text-primary">
                Today's Ayah
              </CardTitle>
              <CardDescription>
                Surah {initialAyahData.arabic.surah.englishName} (
                {initialAyahData.arabic.surah.name}), Ayah{" "}
                {initialAyahData.arabic.numberInSurah}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 p-4 pt-6 md:p-6">
              <p
                dir="rtl"
                className="font-headline text-right text-2xl leading-relaxed text-foreground md:text-4xl"
              >
                {initialAyahData.arabic.text}
              </p>
              <Separator />
              <Tabs defaultValue="english" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="english">English</TabsTrigger>
                  <TabsTrigger value="urdu">Urdu</TabsTrigger>
                </TabsList>
                <TabsContent value="english" className="mt-4 space-y-4 pt-4">
                  <div>
                    <Label className="font-bold uppercase tracking-wider text-muted-foreground">
                      Transliteration
                    </Label>
                    <p className="italic text-lg">{initialAyahData.transliteration.text}</p>
                  </div>
                  <Separator />
                  <div>
                    <Label className="font-bold uppercase tracking-wider text-muted-foreground">
                      Meaning
                    </Label>
                    <p className="text-lg">{initialAyahData.english.text}</p>
                  </div>
                </TabsContent>
                <TabsContent value="urdu" className="mt-4 space-y-4 pt-4">
                  <div dir="rtl" className="text-right">
                    <Label className="font-bold uppercase tracking-wider text-muted-foreground">
                      ترجمہ
                    </Label>
                    <p className="font-body text-xl">{initialAyahData.urdu.text}</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">
                  Tafsir
                </CardTitle>
                <CardDescription>
                  A lesson based on today's Ayah.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 md:p-6">
              {lesson.loading ? (
                <div className="flex flex-col items-center justify-center gap-4 py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-muted-foreground">Generating your daily lesson...</p>
                </div>
            ) : (
                 <Tabs defaultValue="english" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="english">English</TabsTrigger>
                    <TabsTrigger value="urdu">Urdu</TabsTrigger>
                  </TabsList>
                  <TabsContent value="english" className="mt-4 space-y-4 pt-4">
                    <div className="space-y-4 text-base text-foreground/90 max-h-[60vh] overflow-y-auto pr-2">
                        <TafsirContent content={lesson.data?.english || ''} />
                    </div>
                  </TabsContent>
                  <TabsContent value="urdu" className="mt-4 space-y-4 pt-4">
                    <div className="space-y-4 text-base text-foreground/90 max-h-[60vh] overflow-y-auto pr-2 text-right">
                      <TafsirContent content={lesson.data?.urdu || ''} />
                    </div>
                  </TabsContent>
                 </Tabs>
            )}
              </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
