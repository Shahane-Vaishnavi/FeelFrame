export type Mood = 'happy' | 'sad' | 'stressed' | 'neutral' | 'excited' | 'calm' | 'angry';

export type MoodEntry = {
  id: string;
  mood: string;
  confidence: number;
  emoji: string;
  source: 'text' | 'selfie' | 'voice';
  timestamp: Date;
};

export type Task = {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
};

export type AISuggestion = {
    quote: string;
    breathingExercise: string;
    recommendedTasks: Task[];
    energyLevel: number; // 0-100
};
