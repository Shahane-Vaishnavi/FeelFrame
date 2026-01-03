'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Camera, Mic } from 'lucide-react';
import TextMoodDetector from './TextMoodDetector';
import SelfieMoodDetector from './SelfieMoodDetector';
import VoiceMoodDetector from './VoiceMoodDetector';
import { useState } from 'react';
import { MoodEntry } from '@/lib/types';
import MoodResultCard from './MoodResultCard';
import { useAppState } from "@/context/AppStateContext";

export default function MoodDetectionTabs() {
    const [result, setResult] = useState<Omit<MoodEntry, 'id' | 'timestamp'> | null>(null);
    const { addMoodEntry } = useAppState();

    const handleAnalysisComplete = (newResult: Omit<MoodEntry, 'id' | 'timestamp'>) => {
        setResult(newResult);
        addMoodEntry(newResult);
    }
    
    return (
        <div>
            <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="text"><FileText className="w-4 h-4 mr-2"/>Text</TabsTrigger>
                    <TabsTrigger value="selfie"><Camera className="w-4 h-4 mr-2"/>Selfie</TabsTrigger>
                    <TabsTrigger value="voice"><Mic className="w-4 h-4 mr-2"/>Voice</TabsTrigger>
                </TabsList>
                <TabsContent value="text">
                    <TextMoodDetector onAnalysisComplete={handleAnalysisComplete} />
                </TabsContent>
                <TabsContent value="selfie">
                    <SelfieMoodDetector onAnalysisComplete={handleAnalysisComplete} />
                </TabsContent>
                <TabsContent value="voice">
                    <VoiceMoodDetector onAnalysisComplete={handleAnalysisComplete} />
                </TabsContent>
            </Tabs>
            {result && (
                <div className="mt-6">
                    <h2 className="text-xl font-bold font-headline mb-4">Analysis Result</h2>
                    <MoodResultCard result={result} />
                </div>
            )}
        </div>
    )
}
