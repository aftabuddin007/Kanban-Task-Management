"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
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
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
    >
      {/* Drag Handle */}
      <div
        {...listeners}
        className="cursor-grab active:cursor-grabbing"
      >
        <TaskCard
          task={task}
          onClick={onClick}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}