
import { Task } from "@/types/board";
import TaskCard from "./TaskCard";
import { AnimatePresence } from "framer-motion";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import DraggableTask from "./DraggableTask";
import DroppableColumn from "./DroppableColumn";
interface ColumnProps {
  title: string;
  tasks: Task[];
  columnId: string;
  onAddTask: (columnId: string) => void;
  onEditTask: (task: Task, columnId: string) => void;
  onDeleteTask: (taskId: string) => void;
  darkMode: boolean;
}
export default function Column({
  title,
  tasks,
  columnId,
  onAddTask,
  onEditTask,
  onDeleteTask,
  darkMode,
}: ColumnProps){
  return (
    
<DroppableColumn id={columnId}>
<div
  className={`min-w-[300px] rounded-xl p-4 transition-colors duration-300 ${
    darkMode
      ? "bg-gray-800"
      : "bg-gray-100"
  }`}
>
<h2
  className={`font-bold text-lg mb-4 flex justify-between items-center ${
    darkMode ? "text-white" : "text-gray-900"
  }`}
>
  <span>{title}</span>

  <span
    className={`px-2 py-1 rounded-full text-sm ${
      darkMode
        ? "bg-gray-700 text-white"
        : "bg-gray-300 text-gray-900"
    }`}
  >
    {tasks.length}
  </span>
</h2>
      <button
        onClick={() => onAddTask(columnId)}
        className="w-full mb-4 rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 cursor-pointer"
      >
        + Add Task
      </button>

      {tasks.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
  <div className="text-5xl mb-2">📭</div>

  <p>No Tasks</p>

  <p className="text-sm">
    Click Add Task to create one
  </p>
</div>
      ) : (
        <SortableContext
  items={tasks.map((task) => task.id)}
  strategy={verticalListSortingStrategy}
>
  <AnimatePresence mode="popLayout">
  {tasks.map((task) => (
    <DraggableTask
      key={task.id}
      task={task}
      onClick={() => onEditTask(task, columnId)}
      onDelete={() => onDeleteTask(task.id)}
    />
  ))}
</AnimatePresence>
</SortableContext>
      )}
    </div>
    </DroppableColumn>
  );
}