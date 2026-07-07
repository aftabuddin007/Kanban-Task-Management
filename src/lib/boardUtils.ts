import { arrayMove } from "@dnd-kit/sortable";
import { Columns, Task } from "@/types/board";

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

/**
 * Move task within same column OR between columns
 */
export function moveTask(
  columns: Columns[],
  activeId: string,
  overId: string
): Columns[] {
  const sourceColumn = columns.find((column) =>
    column.tasks.some((task) => task.id === activeId)
  );

  if (!sourceColumn) return columns;

  const destinationColumn =
    columns.find((column) => column.id === overId) ||
    columns.find((column) =>
      column.tasks.some((task) => task.id === overId)
    );

  if (!destinationColumn) return columns;

  const activeIndex = sourceColumn.tasks.findIndex(
    (task) => task.id === activeId
  );

  const draggedTask = sourceColumn.tasks[activeIndex];

  // -----------------------------
  // SAME COLUMN REORDER
  // -----------------------------
  if (sourceColumn.id === destinationColumn.id) {
    const overIndex = destinationColumn.tasks.findIndex(
      (task) => task.id === overId
    );

    if (overIndex === -1) return columns;

    return columns.map((column) =>
      column.id === sourceColumn.id
        ? {
            ...column,
            tasks: arrayMove(column.tasks, activeIndex, overIndex),
          }
        : column
    );
  }

  // -----------------------------
  // CROSS COLUMN MOVE
  // -----------------------------
  const sourceTasks = sourceColumn.tasks.filter(
    (task) => task.id !== activeId
  );

  const destinationTasks = [...destinationColumn.tasks];

  const overIndex = destinationTasks.findIndex(
    (task) => task.id === overId
  );

  if (overIndex === -1) {
    destinationTasks.push(draggedTask);
  } else {
    destinationTasks.splice(overIndex, 0, draggedTask);
  }

  return columns.map((column) => {
    if (column.id === sourceColumn.id) {
      return {
        ...column,
        tasks: sourceTasks,
      };
    }

    if (column.id === destinationColumn.id) {
      return {
        ...column,
        tasks: destinationTasks,
      };
    }

    return column;
  });
}