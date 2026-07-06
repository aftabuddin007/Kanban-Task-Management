import { Task } from "@/types/Board";


interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const priorityColor = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-green-500",
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-3 hover:shadow-lg transition">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{task.title}</h3>

        <span
          className={`text-white text-xs px-2 py-1 rounded ${priorityColor[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <p className="text-gray-500 text-sm mt-2">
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

      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <span>👤 {task.assignee}</span>

        <span>{task.dueDate}</span>
      </div>
    </div>
  );
}