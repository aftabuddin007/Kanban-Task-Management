"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { Task } from "@/types/board";
import TaskCard from "./TaskCard";

interface Props {
  task: Task;
  onClick: () => void;
  onDelete: () => void;
}

export default function DraggableTask({
  task,
  onClick,
  onDelete,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative group">
      <TaskCard
        task={task}
        onClick={onClick}
        onDelete={onDelete}
      />

      {/* Drag Handle */}
      <button
        {...attributes}
        {...listeners}
        type="button"
        aria-label="Drag task"
             className="absolute top-3 right-3 z-20 rounded-md p-1 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-200 dark:hover:bg-gray-600"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical size={18} />
      </button>
    </div>
  );
}