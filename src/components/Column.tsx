
import { Task } from "@/types/Board";
import TaskCard from "./TaskCard";


interface ColumnProps {
  title: string;
  tasks: Task[];
  columnId: string;
  onAddTask: (columnId: string) => void;
}
export default function Column({
  title,
  tasks,
  columnId,
  onAddTask,
}: ColumnProps)  {
  return (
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
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
          />
        ))
      )}
    </div>
  );
}