"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Task } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

interface AddTaskFormProps {
    onAddTask: (task: Omit<Task, 'id' | 'completed'>) => void;
}

export function AddTaskForm({ onAddTask }: AddTaskFormProps) {
    const [text, setText] = useState("");
    const [priority, setPriority] = useState<Task['priority']>('medium');
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) {
            toast({
                variant: "destructive",
                title: "Task text is required",
            });
            return;
        }
        onAddTask({ text, priority });
        setText("");
        setPriority("medium");
    };

    return (
        <Card>
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Add a New Task</CardTitle>
                    <CardDescription>What do you need to get done?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="task-text">Task</Label>
                        <Input
                            id="task-text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="e.g., Water the plants"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="task-priority">Priority</Label>
                        <Select value={priority} onValueChange={(value: Task['priority']) => setPriority(value)}>
                            <SelectTrigger id="task-priority">
                                <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full">Add Task</Button>
                </CardFooter>
            </form>
        </Card>
    );
}
