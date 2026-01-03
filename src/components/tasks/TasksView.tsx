"use client";

import { useAppState } from "@/context/AppStateContext";
import { Task } from "@/lib/types";
import { useMemo } from "react";
import { AddTaskForm } from "./AddTaskForm";
import { TaskItem } from "./TaskItem";
import { Card, CardContent } from "../ui/card";

export default function TasksView() {
    const { tasks, addTask, toggleTask, latestMood } = useAppState();

    const sortedTasks = useMemo(() => {
        const incomplete = tasks.filter(t => !t.completed);
        const complete = tasks.filter(t => t.completed);

        const priorityOrder = { 'high': 1, 'medium': 2, 'low': 3 };
        
        // Simple mood-based sorting logic
        if (latestMood) {
            const mood = latestMood.mood.toLowerCase();
            if (mood.includes('stress') || mood.includes('sad')) {
                // Prioritize low-effort tasks
                incomplete.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]).reverse();
            } else if (mood.includes('happy') || mood.includes('excited') || mood.includes('productive')) {
                // Prioritize high-effort tasks
                incomplete.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
            } else {
                 // Default sort by priority
                 incomplete.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
            }
        } else {
            // Default sort by priority
            incomplete.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
        }

        return [...incomplete, ...complete];
    }, [tasks, latestMood]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card>
                    <CardContent className="p-4">
                        {sortedTasks.length > 0 ? (
                            <ul className="space-y-2">
                                {sortedTasks.map(task => (
                                    <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                                ))}
                            </ul>
                        ) : (
                            <p className="text-center text-muted-foreground py-8">No tasks yet. Add one to get started!</p>
                        )}
                    </CardContent>
                </Card>
            </div>
            <div>
                <AddTaskForm onAddTask={addTask} />
            </div>
        </div>
    );
}
