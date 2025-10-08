"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import {
  BookOpen,
  Loader2,
  Moon,
  Sparkles,
} from "lucide-react";

import type { FullAyahData, User } from "@/lib/types";
import { USERS, PAST_REFLECTIONS } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getPersonalizedInsightsAction } from "@/app/actions";
import { PrayerBeadsIcon } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export function ReflectionClient({
  initialAyahData,
}: {
  initialAyahData: FullAyahData;
}) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-banner");

  const [currentUser] = useState<User>(USERS[0]);
  const [reflection, setReflection] = useState<string>("");
  const [isRead, setIsRead] = useState<boolean>(false);

  const [insights, setInsights] = useState<{
    loading: boolean;
    data: string | null;
    open: boolean;
  }>({
    loading: false,
    data: null,
    open: false,
  });

  const handleReflectionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReflection(e.target.value);
  };

  const handleMarkAsRead = (checked: boolean) => {
    setIsRead(checked);
    if(checked) {
        toast({
            title: "Marked as Read",
            description: "Great job on completing your daily reflection!",
        });
    }
  };

  const handleGetInsights = async () => {
    setInsights({ loading: true, data: null, open: true });
    startTransition(async () => {
      const pastReflections = PAST_REFLECTIONS[currentUser.id] || [];
      const allReflections = reflection ? [...pastReflections, reflection] : pastReflections;

      const result = await getPersonalizedInsightsAction({
        dailyAyah: initialAyahData.arabic.text,
        englishTranslation: initialAyahData.english.text,
        urduTranslation: initialAyahData.urdu.text,
        pastReflections: allReflections,
      });
      setInsights({ loading: false, data: result.insights, open: true });
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Moon className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-2xl font-bold text-primary md:text-3xl">
              Daily Ayah Reflections
            </h1>
          </div>
          <Avatar className="h-12 w-12 border-2 border-accent">
            <AvatarImage
              src={currentUser.avatar}
              alt={currentUser.name}
              data-ai-hint="person"
            />
            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <main>
        {heroImage && (
          <div className="relative mb-8 h-48 w-full md:h-64">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        )}

        <div className="container mx-auto -mt-32 max-w-4xl space-y-8 px-4 pb-12 md:-mt-40">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">
                Today's Ayah
              </CardTitle>
              <CardDescription>
                Surah {initialAyahData.arabic.surah.englishName} (
                {initialAyahData.arabic.surah.name}), Ayah{" "}
                {initialAyahData.arabic.numberInSurah}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p
                dir="rtl"
                className="font-headline text-right text-3xl leading-relaxed text-foreground"
              >
                {initialAyahData.arabic.text}
              </p>
              <Separator />
              <Tabs defaultValue="english" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="english">English</TabsTrigger>
                  <TabsTrigger value="urdu">Urdu</TabsTrigger>
                </TabsList>
                <TabsContent value="english" className="mt-4 space-y-4">
                  <div>
                    <Label className="font-bold text-muted-foreground">
                      Transliteration
                    </Label>
                    <p className="italic">{initialAyahData.transliteration.text}</p>
                  </div>
                  <div>
                    <Label className="font-bold text-muted-foreground">
                      Meaning
                    </Label>
                    <p>{initialAyahData.english.text}</p>
                  </div>
                </TabsContent>
                <TabsContent value="urdu" className="mt-4 space-y-4">
                  <div dir="rtl" className="text-right">
                    <Label className="font-bold text-muted-foreground">
                      ترجمہ
                    </Label>
                    <p className="font-body">{initialAyahData.urdu.text}</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">
                Daily Reflections
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label
                  htmlFor="reflection"
                  className="mb-2 block font-bold"
                >{`What did you learn today, ${currentUser.name}?`}</Label>
                <Textarea
                  id="reflection"
                  placeholder="Share your thoughts..."
                  value={reflection}
                  onChange={handleReflectionChange}
                  className="min-h-[120px]"
                />
              </div>
              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                 <div className="flex items-center space-x-2">
                    <Switch id="mark-as-read" onCheckedChange={handleMarkAsRead} checked={isRead} />
                    <Label htmlFor="mark-as-read">Mark as Read</Label>
                </div>
                <Button onClick={handleGetInsights} disabled={isPending}>
                  {isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Get Personalized Insights
                </Button>
              </div>
            </CardContent>
             <CardFooter className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><BookOpen className="h-4 w-4"/><span>Read</span></div>
                    <div className="flex items-center gap-2"><PrayerBeadsIcon className="h-4 w-4"/><span>Reflect</span></div>
                    <div className="flex items-center gap-2"><Sparkles className="h-4 w-4"/><span>Discover</span></div>
                </CardFooter>
          </Card>
        </div>
      </main>

      <Dialog open={insights.open} onOpenChange={(open) => setInsights(p => ({...p, open}))}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary">Personalized Insights</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {insights.loading ? (
                <div className="flex flex-col items-center justify-center gap-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-muted-foreground">Generating your personalized summary...</p>
                </div>
            ) : (
                 <div className="space-y-4 text-sm text-foreground/90 max-h-[60vh] overflow-y-auto pr-2">
                    {insights.data?.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
