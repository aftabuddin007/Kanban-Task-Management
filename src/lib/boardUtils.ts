import { Columns,Task } from "@/types/board";

export function addTask(
  columns: Columns[],
  columnId: string,
  task: Task
): Columns[] {
  return columns.map((column) =>
    column.id === columnId
      ? {
          ...column,
          tasks: [...column.tasks, task],
        }
      : column
  );
}

export function deleteTask(
  columns: Columns[],
  columnId: string,
  taskId: string
): Columns[] {
  return columns.map((column) =>
    column.id === columnId
      ? {
          ...column,
          tasks: column.tasks.filter((task) => task.id !== taskId),
        }
      : column
  );
}

export function updateTask(
  columns: Columns[],
  columnId: string,
  updatedTask: Task
): Columns[] {
  return columns.map((column) =>
    column.id === columnId
      ? {
          ...column,
          tasks: column.tasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
          ),
        }
      : column
  );
}