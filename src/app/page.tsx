import { getDailyAyah } from "@/lib/quran";
import { ReflectionClient } from "@/components/reflection-client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import Loading from "./loading";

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
    
    return <ReflectionClient initialAyahData={ayahData} />;
}
