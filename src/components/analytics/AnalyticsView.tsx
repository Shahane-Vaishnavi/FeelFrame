"use client";

import { useAppState } from "@/context/AppStateContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import MoodTrendChart from "./MoodTrendChart";
import TaskCompletionChart from "./TaskCompletionChart";
import { BarChart3 } from "lucide-react";

export default function AnalyticsView() {
    const { moodHistory, tasks } = useAppState();

    const moodScoreMap: { [key: string]: number } = {
        happy: 5,
        excited: 5,
        productive: 4,
        calm: 4,
        neutral: 3,
        stressed: 2,
        sad: 1,
        angry: 1,
    };

    // Prepare data for charts
    const moodChartData = moodHistory.map(entry => ({
        date: new Date(entry.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        mood: moodScoreMap[entry.mood.toLowerCase()] || 3,
    })).reverse();

    const tasksCompleted = tasks.filter(t => t.completed).length;
    const tasksTotal = tasks.length;
    const productivityScore = tasksTotal > 0 ? Math.round((tasksCompleted / tasksTotal) * 100) : 0;
    
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Mood Trend</CardTitle>
                    <CardDescription>Your mood scores over the last entries.</CardDescription>
                </CardHeader>
                <CardContent>
                    {moodHistory.length > 0 ? (
                        <MoodTrendChart data={moodChartData} />
                    ) : (
                        <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                            No mood data yet. Analyze your mood to see trends.
                        </div>
                    )}
                </CardContent>
            </Card>

             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Task Completion</CardTitle>
                    <CardDescription>A summary of your tasks.</CardDescription>
                </CardHeader>
                <CardContent>
                     {tasks.length > 0 ? (
                        <TaskCompletionChart completed={tasksCompleted} total={tasksTotal} />
                     ) : (
                        <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                           No tasks found.
                        </div>
                     )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">
                        Daily Productivity
                    </CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-5xl font-bold">{productivityScore}%</div>
                    <p className="text-xs text-muted-foreground">
                        {tasksCompleted} of {tasksTotal} tasks completed
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
