import { Task } from "@/types/board";
import { motion } from "framer-motion";
import { Calendar, User, Trash2, Edit3 } from "lucide-react";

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
  
  // Refined priority styling using modern light-background variants with matching text
  const priorityStyles = {
    High: "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/50",
    Medium: "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/50",
    Low: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      onClick={onClick}
      className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-gray-800/90 text-gray-900 dark:text-gray-100 border border-gray-100 dark:border-gray-700/80 shadow-sm hover:shadow-md transition-all p-5 mb-4 cursor-pointer backdrop-blur-sm"
    >
      {/* Top Section: Title & Priority Badge */}
      <div>
        <div className="flex justify-between items-start gap-3">
          <h3 className="font-semibold text-base tracking-tight leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
            {task.title}
          </h3>

          <span
            className={`text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-md border shrink-0 ${
              priorityStyles[task.priority] || priorityStyles.Low
            }`}
          >
            {task.priority}
          </span>
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 line-clamp-3 leading-relaxed">
            {task.description}
          </p>
        )}

        {/* Labels / Tags */}
        {task.labels && task.labels.length > 0 && (
          <div className="flex gap-1.5 mt-4 flex-wrap">
            {task.labels.map((label) => (
              <span
                key={label}
                className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs font-medium px-2.5 py-0.5 rounded-md border border-gray-100 dark:border-gray-700"
              >
                {label}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Section: Meta Data & Contextual Actions */}
      <div className="mt-5 pt-3.5 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-4">
          {/* Assignee */}
          <div className="flex items-center gap-1.5">
            <User size={14} className="text-gray-400 dark:text-gray-500" />
            <span className="font-medium truncate max-w-[100px]">{task.assignee}</span>
          </div>

          {/* Due Date */}
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-gray-400 dark:text-gray-500" />
            <span>{task.dueDate}</span>
          </div>
        </div>

        {/* Inline Actions: Smoothly fades in on card hover */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            title="Edit Task"
          >
            <Edit3 size={15} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
            title="Delete Task"
          >
            <Trash2 size={15} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}