"use client";

import { Columns } from "@/types/Board";
import Column from "./Column";
import { useState } from "react";
import ColumnComponent from "./Column";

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
const addTask = (columnId: string) => {
  const title = prompt("Enter Task Title");

  if (!title) return;

  const newTask = {
    id: Date.now().toString(),
    title,
    description: "",
    assignee: "Unassigned",
    priority: "Medium" as const,
    dueDate: "",
    labels: [],
  };

  setColumns((prev) =>
    prev.map((column) =>
      column.id === columnId
        ? { ...column, tasks: [...column.tasks, newTask] }
        : column
    )
  );
};
  return (
    <div className="min-h-screen text-gray-900 bg-gray-200 p-6">
      <h1 className="text-3xl font-bold mb-6">
        Kanban Board
      </h1>
        
      <div className="flex gap-5 overflow-x-auto">
        {columns.map((column) => (
          <ColumnComponent
  key={column.id}
  columnId={column.id}
  title={column.title}
  tasks={column.tasks}
  onAddTask={addTask}
/>
        ))}
      </div>
    </div>
  );
}