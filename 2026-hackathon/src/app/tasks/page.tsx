import { Suspense } from "react";
import TasksContent from "./tasksContent";

export default function TasksPage() {
  return (
    <Suspense fallback={<div>Loading tasks...</div>}>
      <TasksContent />
    </Suspense>
  );
}