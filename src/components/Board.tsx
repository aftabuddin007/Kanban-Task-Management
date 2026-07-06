"use client";

import { Columns,Task } from "@/types/board";
import { deleteTask } from "@/lib/boardUtils";
import { useState } from "react";
import Column from "./Column";
import AddTaskModal from "./AddTaskModal";
import {
  DndContext,
  closestCenter,
  DragEndEvent,
} from "@dnd-kit/core";
const initialColumns :Columns[]= [
  {
    id: "backlog",
    title: "Backlog",
    tasks: [
      {
        id: "1",
        title: "Design Landing Page",
        description: "Create homepage UI",
        assignee: "Shiv",
        priority: "High" as const ,
        dueDate: "10 Jul",
        labels: ["UI", "Frontend"],
      },
    ],
  },

  {
    id: "todo",
    title: "Todo",
    tasks: [
      {
        id: "2",
        title: "Setup API",
        description: "Connect backend",
        assignee: "John",
        priority: "Medium" as const,
        dueDate: "12 Jul",
        labels: ["Backend"],
      },
    ],
  },

  {
    id: "progress",
    title: "In Progress",
    tasks: [],
  },

  {
    id: "review",
    title: "Review",
    tasks: [],
  },

  {
    id: "done",
    title: "Done",
    tasks: [],
  },
];

export default function Board() {
const [columns, setColumns] = useState<Columns[]>(initialColumns);
const [isModalOpen, setIsModalOpen] = useState(false);
const [selectedColumnId, setSelectedColumnId] = useState("");
const addTask = (columnId: string) => {
  setSelectedColumnId(columnId);
  setIsModalOpen(true);
};
const editTask = (task: Task, columnId: string) => {

  setSelectedColumnId(columnId);
  setIsModalOpen(true);
};
const saveTask = (task: {
  title: string;
  description: string;
  assignee: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  labels: string[];
}) => {
  const newTask = {
    id: Date.now().toString(),
    ...task,
  };

  setColumns((prev) =>
    prev.map((column) =>
      column.id === selectedColumnId
        ? {
            ...column,
            tasks: [...column.tasks, newTask],
          }
        : column
    )
  );

  setIsModalOpen(false);
};
const handleDeleteTask = (taskId: string, columnId: string) => {
  setColumns((prev) => deleteTask(prev, columnId, taskId));
};
const handleDragEnd = (event: DragEndEvent) => {
  console.log("ACTIVE:", event.active.id);
  console.log("OVER:", event.over?.id);
};
 return (
  <div className="min-h-screen text-gray-900 bg-gray-200 p-6">
    <h1 className="text-3xl font-bold mb-6">
      Kanban Board
    </h1>

   <DndContext
  collisionDetection={closestCenter}
  onDragEnd={handleDragEnd}
>
  <div className="flex gap-5 overflow-x-auto">
    {columns.map((column) => (
      <Column
        key={column.id}
        columnId={column.id}
        title={column.title}
        tasks={column.tasks}
        onAddTask={addTask}
        onEditTask={editTask}
        onDeleteTask={handleDeleteTask}
      />
    ))}
  </div>
</DndContext>

    <AddTaskModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      onSave={saveTask}
    />
  </div>
);
}