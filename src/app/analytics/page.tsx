import AnalyticsView from "@/components/analytics/AnalyticsView";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-8">
       <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Mood Analytics</h1>
        <p className="text-muted-foreground">
          Visualize your mood trends and productivity over time.
        </p>
      </div>
      <AnalyticsView />
    </div>
  );
}
