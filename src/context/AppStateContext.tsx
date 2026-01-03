"use client";

import type { Task, MoodEntry } from '@/lib/types';
import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';

type AppState = {
  moodHistory: MoodEntry[];
  addMoodEntry: (entry: Omit<MoodEntry, 'id' | 'timestamp'>) => void;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTask: (id: string) => void;
  latestMood: MoodEntry | null;
};

const AppStateContext = createContext<AppState | undefined>(undefined);

const mockTasks: Task[] = [
  { id: '1', text: 'Finish project proposal', completed: false, priority: 'high' },
  { id: '2', text: 'Call the doctor', completed: false, priority: 'medium' },
  { id: '3', text: 'Go for a 30-minute walk', completed: true, priority: 'low' },
  { id: '4', text: 'Read a chapter of a book', completed: false, priority: 'low' },
];

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const addMoodEntry = (entry: Omit<MoodEntry, 'id' | 'timestamp'>) => {
    const newEntry: MoodEntry = {
      ...entry,
      id: new Date().toISOString(),
      timestamp: new Date(),
    };
    setMoodHistory(prev => [newEntry, ...prev]);
  };
  
  const addTask = (task: Omit<Task, 'id'| 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: new Date().toISOString(),
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };
  
  const latestMood = moodHistory.length > 0 ? moodHistory[0] : null;

  const value = useMemo(() => ({
    moodHistory,
    addMoodEntry,
    tasks,
    setTasks,
    addTask,
    toggleTask,
    latestMood
  }), [moodHistory, tasks]);

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
