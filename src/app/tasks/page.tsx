import TasksView from "@/components/tasks/TasksView";

export default function TasksPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Task Manager</h1>
        <p className="text-muted-foreground">
          Organize your day and stay productive. Tasks are automatically prioritized based on your mood.
        </p>
      </div>
      <TasksView />
    </div>
  );
}
