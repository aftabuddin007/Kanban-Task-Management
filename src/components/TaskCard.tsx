import { Task } from "@/types/board";

interface TaskCardProps {
  task: Task;
  onClick: () => void;
  onDelete: () => void;
}

export default function TaskCard({
  task,
  onClick,
  onDelete,
}: TaskCardProps) {
  const priorityColor = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-green-500",
  };

  return (
 <div className="rounded-lg shadow p-4 mb-3 transition
                bg-white text-black
                dark:bg-gray-700 dark:text-white">

      {/* Card Content */}
      <div onClick={onClick} className="cursor-pointer">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{task.title}</h3>

          <span
            className={`text-white text-xs px-2 py-1 rounded ${priorityColor[task.priority]}`}
          >
            {task.priority}
          </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
          {task.description}
        </p>

        <div className="flex gap-2 mt-3 flex-wrap">
          {task.labels.map((label) => (
            <span
              key={label}
              className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="mt-4 flex justify-between text-sm text-gray-500 dark:text-gray-300">
          <span>👤 {task.assignee}</span>
          <span>{task.dueDate}</span>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="flex justify-between gap-2 mt-4 border-t border-gray-300 dark:border-gray-600 pt-3">

        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
        >
           Edit
        </button>

        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
        >
           Delete
        </button>

      </div>
    </div>
  );
}