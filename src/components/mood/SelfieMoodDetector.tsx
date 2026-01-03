'use client';

import { useState, useRef, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { detectMoodFromSelfie } from '@/ai/flows/mood-detection-selfie';
import { Camera, Loader2, Video, VideoOff } from 'lucide-react';
import { MoodEntry } from '@/lib/types';

interface SelfieMoodDetectorProps {
    onAnalysisComplete: (result: Omit<MoodEntry, 'id' | 'timestamp'>) => void;
}

export default function SelfieMoodDetector({ onAnalysisComplete }: SelfieMoodDetectorProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const { toast } = useToast();

    const startCamera = useCallback(async () => {
        try {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setIsCameraOn(true);
            } else {
                toast({ variant: 'destructive', title: 'Camera not supported' });
            }
        } catch (error) {
            console.error('Error accessing camera:', error);
            toast({ variant: 'destructive', title: 'Camera access denied', description: 'Please allow camera access in your browser settings.' });
        }
    }, [toast]);

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setIsCameraOn(false);
    }, []);

    const handleCameraToggle = () => {
        if (isCameraOn) {
            stopCamera();
        } else {
            startCamera();
        }
    };

    const captureImage = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUrl = canvas.toDataURL('image/png');
            setCapturedImage(dataUrl);
            stopCamera();
        }
    };
    
    const analyzeImage = async () => {
        if (!capturedImage) return;

        setIsLoading(true);
        try {
            const result = await detectMoodFromSelfie({ photoDataUri: capturedImage });
            onAnalysisComplete({
                mood: result.emotion,
                confidence: result.confidenceScore,
                emoji: result.emoji,
                source: 'selfie',
            });
        } catch (error) {
            console.error('Error analyzing selfie:', error);
            toast({ variant: 'destructive', title: 'Analysis failed', description: 'Could not analyze mood from selfie.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Selfie Analysis</CardTitle>
                <CardDescription>
                    Capture a selfie to analyze your facial expression. Your image is not stored.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="w-full aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center">
                    {isCameraOn ? (
                        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                    ) : capturedImage ? (
                        <img src={capturedImage} alt="Captured selfie" className="w-full h-full object-cover" />
                    ) : (
                        <Camera className="w-16 h-16 text-muted-foreground" />
                    )}
                </div>
                <canvas ref={canvasRef} className="hidden" />
            </CardContent>
            <CardFooter className="flex-col sm:flex-row gap-2">
                <Button onClick={handleCameraToggle} variant="outline" disabled={isLoading || !!capturedImage}>
                    {isCameraOn ? <VideoOff className="mr-2 h-4 w-4" /> : <Video className="mr-2 h-4 w-4" />}
                    {isCameraOn ? 'Stop Camera' : 'Start Camera'}
                </Button>
                {isCameraOn && <Button onClick={captureImage}>Capture</Button>}
                {capturedImage && (
                    <>
                        <Button onClick={() => setCapturedImage(null)} variant="outline" disabled={isLoading}>Retake</Button>
                        <Button onClick={analyzeImage} disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Analyze Mood
                        </Button>
                    </>
                )}
            </CardFooter>
        </Card>
    );
}
