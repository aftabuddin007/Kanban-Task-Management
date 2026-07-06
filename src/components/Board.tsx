"use client";

import { Columns,Task } from "@/types/board";
import { deleteTask } from "@/lib/boardUtils";
import { useState ,useEffect} from "react";


import Column from "./Column";
import AddTaskModal from "./AddTaskModal";
import {
  DndContext,
  closestCenter,
  DragEndEvent,
} from "@dnd-kit/core";
import toast from "react-hot-toast";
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

const [isModalOpen, setIsModalOpen] = useState(false);
const [selectedColumnId, setSelectedColumnId] = useState("");
const [search, setSearch] = useState("");
const [priorityFilter, setPriorityFilter] = useState("All");
const [loading, setLoading] = useState(true);


const addTask = (columnId: string) => {
  setSelectedColumnId(columnId);
  setIsModalOpen(true);
};
const [darkMode, setDarkMode] = useState(() => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("theme") === "dark";
  }
  return false;
});
useEffect(() => {
  localStorage.setItem("theme", darkMode ? "dark" : "light");
}, [darkMode]);
const [editingTask, setEditingTask] = useState<Task | null>(null);
const editTask = (task: Task, columnId: string) => {
  setEditingTask(task);
  setSelectedColumnId(columnId);
  setIsModalOpen(true);
};
const [columns, setColumns] = useState<Columns[]>(() => {
  if (typeof window !== "undefined") {
    const savedBoard = localStorage.getItem("kanban-board");

    if (savedBoard) {
      return JSON.parse(savedBoard);
    }
  }

  return initialColumns;
});
useEffect(() => {
  localStorage.setItem("kanban-board", JSON.stringify(columns));
}, [columns]);
const saveTask = (task: {
  title: string;
  description: string;
  assignee: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  labels: string[];
}) => {

  // EDIT TASK
  if (editingTask) {
    setColumns((prev) =>
      prev.map((column) =>
        column.id === selectedColumnId
          ? {
              ...column,
              tasks: column.tasks.map((t) =>
                t.id === editingTask.id
                  ? {
                      ...editingTask,
                      ...task,
                    }
                  : t
              ),
            }
          : column
      )
    );

    setEditingTask(null);
    setIsModalOpen(false);
    toast.success("Task Edit Successfully!");
    return;
  }

  // ADD NEW TASK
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
  toast.success("Task Added Successfully!");
};
const handleDeleteTask = (taskId: string) => {
  setColumns((prev) =>
    prev.map((column) => ({
      ...column,
      tasks: column.tasks.filter((task) => task.id !== taskId),
   
    }))
  
);
toast.error("Task Deleted!");
};
const handleDragEnd = (event: DragEndEvent) => {
  const { active, over } = event;

  if (!over) return;

  const activeId = active.id.toString();
  const overId = over.id.toString();

  if (activeId === overId) return;

  let sourceColumn: Columns | undefined;
  let destinationColumn: Columns | undefined;
  let draggedTask: Task | undefined;

  // Find source column and dragged task
  for (const column of columns) {
    const task = column.tasks.find((t) => t.id === activeId);

    if (task) {
      sourceColumn = column;
      draggedTask = task;
      break;
    }
  }

  if (!sourceColumn || !draggedTask) return;

  // If dropped on a column
  destinationColumn = columns.find((c) => c.id === overId);

  // If dropped on another task
  if (!destinationColumn) {
    for (const column of columns) {
      const task = column.tasks.find((t) => t.id === overId);

      if (task) {
        destinationColumn = column;
        break;
      }
    }
  }

  if (!destinationColumn) return;

  if (sourceColumn.id === destinationColumn.id) return;

  setColumns((prev) =>
    prev.map((column) => {
      // Remove from source
      if (column.id === sourceColumn!.id) {
        return {
          ...column,
          tasks: column.tasks.filter((t) => t.id !== activeId),
        };
      }

      // Add to destination
      if (column.id === destinationColumn!.id) {
        return {
          ...column,
          tasks: [...column.tasks, draggedTask!],
        };
      }

      return column;
    })
  );
  toast.success("Task Moved");
};

useEffect(() => {
  const timer = setTimeout(() => {
    const saved = localStorage.getItem("kanban-board");

    if (saved) {
      setColumns(JSON.parse(saved));
    }

    setLoading(false);
  }, 1000);

  return () => clearTimeout(timer);
}, []);
if (loading) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-200">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>

      <p className="mt-4 text-lg font-semibold">
        Loading Board...
      </p>
    </div>
  );
}
 return (
  <div
  className={`min-h-screen p-6 transition-colors duration-300 ${
    darkMode
      ? "bg-gray-900 text-white"
      : "bg-gray-200 text-gray-900"
  }`}
>
    <div className="flex justify-between items-center mb-6">

  <div>
    <h1 className="text-3xl font-bold">
      Kanban Task Management
    </h1>

    <p
      className={`mt-1 ${
        darkMode ? "text-gray-400" : "text-gray-600"
      }`}
    >
      Organize your work efficiently.
    </p>
  </div>

  <button
    onClick={() => setDarkMode(!darkMode)}
    className={`px-4 py-2 rounded-lg font-semibold transition ${
      darkMode
        ? "bg-yellow-500 "
        : "bg-gray-800 text-white"
    }`}
  >
    {darkMode ? "☀ Light" : "🌙 Dark"}
  </button>

</div>
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
<div className="mb-6">
  <input
  aria-label="Search tasks"
    type="text"
    placeholder="🔍 Search tasks..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
     className={`w-full md:w-2/3 rounded-lg border p-3 shadow-sm
    ${
      darkMode
        ? "bg-gray-800 text-white border-gray-600 placeholder-gray-400"
        : "bg-white text-black border-gray-300 placeholder-gray-500"
    }`}
  />
</div>
<div className="flex justify-end mb-5 p-1">
  <select
  aria-label="Filter tasks by priority"
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
   className={`w-full md:w-56 rounded-lg border p-3 shadow-sm
    ${
      darkMode
        ? "bg-gray-800 text-white border-gray-600"
        : "bg-white text-black border-gray-300"
    }`}
  >
    <option value="All">All Priorities</option>
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
  </select>
</div>
    </div>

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
          darkMode={darkMode}
      tasks={column.tasks.filter((task) => {
  const query = search.toLowerCase();

  const matchesSearch =
    task.title.toLowerCase().includes(query) ||
    task.description.toLowerCase().includes(query) ||
    task.assignee.toLowerCase().includes(query) ||
    task.labels.some((label) =>
      label.toLowerCase().includes(query)
    );

  const matchesPriority =
    priorityFilter === "All" ||
    task.priority === priorityFilter;

  return matchesSearch && matchesPriority;
})} 
        onAddTask={addTask}
        onEditTask={editTask}
        onDeleteTask={handleDeleteTask}
      />
    ))}
  </div>
</DndContext>

    <AddTaskModal
  isOpen={isModalOpen}
  onClose={() => {
    setEditingTask(null);
    setIsModalOpen(false);
  }}
  onSave={saveTask}
  task={editingTask}
  darkMode={darkMode}
/>
  </div>
);
};