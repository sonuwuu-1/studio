"use client";

import { useState } from "react";
import {
  Loader2,
  Moon,
  Star,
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

function TafsirContent({ content }: { content: string | null }) {
  if (!content) return null;

  const parseSection = (title: string) => {
    // Regex to handle both markdown (**) and HTML (<b>) bold tags for the title
    const regex = new RegExp(`(?:\\*\\*|<b>)${title}(?:\\*\\*|</b>):([\\s\\S]*?)(?=\\n(?:\\*\\*|<b>)|$)`, 'i');
    const match = content.match(regex);
    return match ? match[1].trim().replace(/<\/?b>/g, '') : null;
  };
  
  const teachesUsTitle = "What This Ayah Teaches Us";
  const whatToDoTitle = "What You Should Do";
  
  const teachesUsContent = parseSection(teachesUsTitle);
  const whatToDoContent = parseSection(whatToDoTitle);
  
  // Urdu titles
  const urduTeachesUsTitle = "یہ آیت ہمیں کیا سکھاتی ہے";
  const urduWhatToDoTitle = "آپ کو کیا کرنا چاہئے";

  const urduTeachesUsContent = parseSection(urduTeachesUsTitle);
  const urduWhatToDoContent = parseSection(urduWhatToDoTitle);


  if (teachesUsContent && whatToDoContent) {
    return (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg mb-2 text-primary">{teachesUsTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: teachesUsContent }} />
        </div>
        <div className="pt-2">
          <h3 className="font-bold text-lg mb-2 text-primary">{whatToDoTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: whatToDoContent }} />
        </div>
      </div>
    );
  }

  if (urduTeachesUsContent && urduWhatToDoContent) {
    return (
      <div className="space-y-4" dir="rtl">
        <div>
          <h3 className="font-bold text-lg mb-2 text-primary">{urduTeachesUsTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: urduTeachesUsContent }} />
        </div>
        <div className="pt-2">
          <h3 className="font-bold text-lg mb-2 text-primary">{urduWhatToDoTitle}</h3>
          <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: urduWhatToDoContent }} />
        </div>
      </div>
    );
  }

  // Fallback for old format or if parsing fails
  return <p dangerouslySetInnerHTML={{ __html: content }} />;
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

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Star className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-2xl font-bold text-primary md:text-3xl">
              Daily Ayah Reflections
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Moon className="h-5 w-5" />
            <span className="text-sm">Dark Mode</span>
          </div>
        </div>
      </header>

      <main>
        <div className="container mx-auto max-w-4xl space-y-8 px-4 pb-12 pt-8">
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
            <CardContent className="space-y-6 pt-6">
              <p
                dir="rtl"
                className="font-headline text-right text-4xl leading-relaxed text-foreground"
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
              <CardContent>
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
