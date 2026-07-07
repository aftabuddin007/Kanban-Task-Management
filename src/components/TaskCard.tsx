import { Task } from "@/types/board";
import { motion } from "framer-motion";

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
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{
        scale: 1.02,
        y: -4,
      }}
      whileTap={{ scale: 0.98 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}

    
      onClick={onClick}
     className="group rounded-xl bg-white dark:bg-gray-700
text-black dark:text-white
border border-gray-200 dark:border-gray-600
shadow-md hover:shadow-xl
p-5 mb-4 cursor-pointer relative"
    >
      {/* Card Content */}
      <div>
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{task.title}</h3>

          <span
            className={`text-white text-xs font-semibold
            px-3 py-1 rounded-full shadow-sm
            ${priorityColor[task.priority]}`}
          >
            {task.priority}
          </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm p-1 mt-2">
          {task.description}
        </p>

        <div className="flex gap-2 mt-3 flex-wrap">
          {task.labels.map((label) => (
            <span
              key={label}
              className="bg-blue-100 dark:bg-blue-900
                         text-blue-700 dark:text-blue-200
                         text-xs font-medium
                         px-3 py-1 rounded-full"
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
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="px-4 cursor-pointer py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          Edit
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="px-4 py-2  rounded-lg bg-red-500 text-white hover:bg-red-600 transition cursor-pointer"
        >
          Delete
        </motion.button>
      </div>
    </motion.div>
  );
}