
import { Task } from "@/types/board";
import TaskCard from "./TaskCard";

import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import DraggableTask from "./DraggableTask";
import DroppableColumn from "./DroppableColumn";
interface ColumnProps {
  title: string;
  tasks: Task[];
  columnId: string;
  onAddTask: (columnId: string) => void;
  onEditTask: (task: Task, columnId: string) => void;
  onDeleteTask: (taskId: string, columnId: string) => void;
}
export default function Column({
  title,
  tasks,
  columnId,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: ColumnProps){
  return (
    
<DroppableColumn id={columnId}>
<div className="min-w-[300px] bg-gray-100 rounded-xl p-4">
      <h2 className="font-bold text-lg mb-4">{title}</h2>

      <button
        onClick={() => onAddTask(columnId)}
        className="w-full mb-4 rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
      >
        + Add Task
      </button>

      {tasks.length === 0 ? (
        <div className="text-gray-400 text-center py-10">
          No Tasks
        </div>
      ) : (
        <SortableContext
  items={tasks.map((task) => task.id)}
  strategy={verticalListSortingStrategy}
>
  {tasks.map((task) => (
    <DraggableTask
      key={task.id}
      task={task}
      onClick={() => onEditTask(task, columnId)}
      onDelete={() => onDeleteTask(task.id, columnId)}
    />
  ))}
</SortableContext>
      )}
    </div>
    </DroppableColumn>
  );
}