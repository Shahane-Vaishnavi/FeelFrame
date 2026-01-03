import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MoodEntry } from "@/lib/types";
import { Badge } from "../ui/badge";

interface MoodResultCardProps {
    result: Omit<MoodEntry, 'id' | 'timestamp'>;
}

export default function MoodResultCard({ result }: MoodResultCardProps) {
    const confidencePercent = Math.round(result.confidence * 100);
    return (
        <Card className="bg-card/80 animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
            <CardHeader className="flex flex-row items-start justify-between">
                <div className="space-y-1.5">
                    <CardTitle className="text-2xl font-headline">
                        You seem to be feeling <span className="text-primary capitalize">{result.mood}</span>.
                    </CardTitle>
                </div>
                <div className="text-5xl">{result.emoji}</div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Confidence Score</span>
                        <span className="text-sm font-bold">{confidencePercent}%</span>
                    </div>
                    <Progress value={confidencePercent} className="h-2"/>
                </div>
                 <div>
                    <Badge variant="secondary">Source: {result.source}</Badge>
                </div>
            </CardContent>
        </Card>
    );
}
