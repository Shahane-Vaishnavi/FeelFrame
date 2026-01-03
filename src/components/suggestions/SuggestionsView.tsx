"use client";

import { useAppState } from "@/context/AppStateContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Lightbulb, Wind, Zap } from "lucide-react";
import { Progress } from "../ui/progress";
import { useMemo } from "react";

const suggestionData = {
    happy: {
        quote: "The secret of being happy is accepting where you are in life and making the most out of every day.",
        breathingExercise: "Try a moment of gratitude. Take a deep breath and think of three things you're thankful for.",
        energyLevel: 90,
    },
    sad: {
        quote: "It's okay not to be okay. Allow yourself time to heal, without any judgment.",
        breathingExercise: "Try 'Box Breathing'. Inhale for 4s, hold for 4s, exhale for 4s, hold for 4s. Repeat.",
        energyLevel: 30,
    },
    stressed: {
        quote: "You can't control the wind, but you can adjust your sails. Focus on what you can control.",
        breathingExercise: "Try the '4-7-8' technique. Inhale for 4s, hold for 7s, and exhale slowly for 8s.",
        energyLevel: 40,
    },
    default: {
        quote: "Every day is a new beginning. Take a deep breath, smile, and start again.",
        breathingExercise: "Practice mindful breathing. Focus on your breath moving in and out, without trying to change it.",
        energyLevel: 65,
    }
}

export default function SuggestionsView() {
    const { latestMood } = useAppState();

    const currentSuggestions = useMemo(() => {
        if (!latestMood) return suggestionData.default;
        const mood = latestMood.mood.toLowerCase();
        if (mood in suggestionData) return suggestionData[mood as keyof typeof suggestionData];
        return suggestionData.default;
    }, [latestMood]);


    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Energy Level</CardTitle>
                    <Zap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{currentSuggestions.energyLevel}%</div>
                    <p className="text-xs text-muted-foreground">Based on your latest mood</p>
                    <Progress value={currentSuggestions.energyLevel} className="mt-4 h-2" />
                </CardContent>
            </Card>
            <Card className="lg:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Motivational Quote</CardTitle>
                    <Lightbulb className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <p className="text-lg font-medium italic">"{currentSuggestions.quote}"</p>
                </CardContent>
            </Card>
            <Card className="lg:col-span-3">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Breathing Exercise</CardTitle>
                    <Wind className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <p className="text-base">{currentSuggestions.breathingExercise}</p>
                </CardContent>
            </Card>
        </div>
    );
}
