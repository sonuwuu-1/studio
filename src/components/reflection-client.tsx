"use client";

import { useEffect, useState, useTransition } from "react";
import {
  BookOpen,
  Loader2,
  Moon,
  Sparkles,
  Star,
} from "lucide-react";

import type { FullAyahData } from "@/lib/types";
import { PAST_REFLECTIONS } from "@/lib/mock-data";
import { getPersonalizedInsightsAction } from "@/app/actions";
import { PrayerBeadsIcon } from "@/components/icons";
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

export function ReflectionClient({
  initialAyahData,
}: {
  initialAyahData: FullAyahData;
}) {
  const [isPending, startTransition] = useTransition();

  const [insights, setInsights] = useState<{
    loading: boolean;
    data: string | null;
  }>({
    loading: true,
    data: null,
  });

  useEffect(() => {
    const generateInsights = () => {
      startTransition(async () => {
        const result = await getPersonalizedInsightsAction({
          dailyAyah: initialAyahData.arabic.text,
          englishTranslation: initialAyahData.english.text,
          urduTranslation: initialAyahData.urdu.text,
          pastReflections: PAST_REFLECTIONS,
        });
        setInsights({ loading: false, data: result.insights });
      });
    };

    generateInsights();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialAyahData]);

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
                  Personalized insights based on today's Ayah.
                </CardDescription>
              </CardHeader>
              <CardContent>
              {insights.loading ? (
                <div className="flex flex-col items-center justify-center gap-4 py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-muted-foreground">Generating your personalized summary...</p>
                </div>
            ) : (
                 <div className="space-y-4 text-base text-foreground/90 max-h-[60vh] overflow-y-auto pr-2">
                    {insights.data?.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                </div>
            )}
              </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
