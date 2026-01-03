import SuggestionsView from "@/components/suggestions/SuggestionsView";

export default function SuggestionsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Suggestions</h1>
        <p className="text-muted-foreground">
          Personalized tips to boost your mood and energy.
        </p>
      </div>
      <SuggestionsView />
    </div>
  );
}
