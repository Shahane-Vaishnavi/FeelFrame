'use client';

import { useState, useRef, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { analyzeMoodFromVoice } from '@/ai/flows/mood-detection-voice';
import { Loader2, Mic, MicOff, Square } from 'lucide-react';
import { getBase64 } from '@/lib/utils';
import { MoodEntry } from '@/lib/types';
import { Progress } from '../ui/progress';

interface VoiceMoodDetectorProps {
    onAnalysisComplete: (result: Omit<MoodEntry, 'id' | 'timestamp'>) => void;
}

export default function VoiceMoodDetector({ onAnalysisComplete }: VoiceMoodDetectorProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const { toast } = useToast();

    const startRecording = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
                setAudioBlob(blob);
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);
                audioChunksRef.current = [];
                stream.getTracks().forEach(track => track.stop());
            };
            mediaRecorderRef.current.start();
            setIsRecording(true);
            setAudioUrl(null);
            setAudioBlob(null);
        } catch (error) {
            console.error('Error accessing microphone:', error);
            toast({ variant: 'destructive', title: 'Microphone access denied', description: 'Please allow microphone access in your browser settings.' });
        }
    }, [toast]);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    }, [isRecording]);

    const handleAnalyze = async () => {
        if (!audioBlob) return;
        setIsLoading(true);
        try {
            const voiceDataUri = await getBase64(audioBlob);
            const result = await analyzeMoodFromVoice({ voiceDataUri });
            onAnalysisComplete({
                mood: result.emotionName,
                confidence: result.confidenceScore,
                emoji: result.emoji,
                source: 'voice',
            });
        } catch (error) {
            console.error('Error analyzing voice:', error);
            toast({ variant: 'destructive', title: 'Analysis failed', description: 'Could not analyze mood from voice.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Voice Analysis</CardTitle>
                <CardDescription>
                    Record a short voice memo about your current state of mind. Your recording is not stored.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="flex items-center justify-center h-24 w-24 rounded-full bg-muted">
                    {isRecording ? <Mic className="w-12 h-12 text-primary animate-pulse" /> : <MicOff className="w-12 h-12 text-muted-foreground" />}
                </div>
                {isRecording && <p className='text-sm text-primary'>Recording...</p>}
                {audioUrl && (
                    <div className="w-full">
                        <audio src={audioUrl} controls className="w-full" />
                    </div>
                )}
            </CardContent>
            <CardFooter className="flex-col sm:flex-row gap-2">
                {!isRecording ? (
                    <Button onClick={startRecording} disabled={isLoading}>
                        <Mic className="mr-2 h-4 w-4" /> Start Recording
                    </Button>
                ) : (
                    <Button onClick={stopRecording} variant="destructive">
                        <Square className="mr-2 h-4 w-4" /> Stop Recording
                    </Button>
                )}
                {audioUrl && (
                     <Button onClick={handleAnalyze} disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Analyze Mood
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
