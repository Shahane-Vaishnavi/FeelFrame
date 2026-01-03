"use client";

import { Task } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
}

const priorityVariantMap: Record<Task['priority'], 'destructive' | 'secondary' | 'default'> = {
    high: 'destructive',
    medium: 'secondary',
    low: 'default',
};

export function TaskItem({ task, onToggle }: TaskItemProps) {
    return (
        <li className="flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-muted/50">
            <Checkbox
                id={`task-${task.id}`}
                checked={task.completed}
                onCheckedChange={() => onToggle(task.id)}
            />
            <label
                htmlFor={`task-${task.id}`}
                className={cn(
                    "flex-1 text-sm font-medium leading-none cursor-pointer",
                    task.completed ? "line-through text-muted-foreground" : ""
                )}
            >
                {task.text}
            </label>
            <Badge 
                variant={task.completed ? "outline" : priorityVariantMap[task.priority]}
                className="capitalize"
            >
                {task.priority}
            </Badge>
        </li>
    );
}
