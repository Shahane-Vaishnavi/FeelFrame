import MoodDetectionTabs from "@/components/mood/MoodDetectionTabs";

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">How are you feeling today?</h1>
        <p className="text-muted-foreground">
          Select a method to analyze your mood and get personalized insights.
        </p>
      </div>
      <MoodDetectionTabs />
    </div>
  );
}
