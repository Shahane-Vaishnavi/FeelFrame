'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { analyzeMoodFromText } from '@/ai/flows/mood-detection-text';
import { Loader2 } from 'lucide-react';
import { MoodEntry } from '@/lib/types';

interface TextMoodDetectorProps {
    onAnalysisComplete: (result: Omit<MoodEntry, 'id' | 'timestamp'>) => void;
}

export default function TextMoodDetector({ onAnalysisComplete }: TextMoodDetectorProps) {
    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) {
            toast({
                variant: 'destructive',
                title: 'Input required',
                description: 'Please enter some text to analyze your mood.',
            });
            return;
        }

        setIsLoading(true);
        try {
            const result = await analyzeMoodFromText({ text });
            onAnalysisComplete({
                mood: result.emotion,
                confidence: result.confidenceScore,
                emoji: result.emoji,
                source: 'text',
            });
        } catch (error) {
            console.error('Error analyzing text mood:', error);
            toast({
                variant: 'destructive',
                title: 'Analysis failed',
                description: 'Could not analyze mood from text. Please try again.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Text Analysis</CardTitle>
                    <CardDescription>
                        Write a few sentences about how you're feeling right now.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea
                        placeholder="For example: 'I had a great day, feeling very productive!'"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        rows={4}
                        disabled={isLoading}
                    />
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={isLoading || !text.trim()}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Analyze Mood
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
