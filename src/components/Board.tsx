"use client";

import { Columns, Task } from "@/types/board";
import { deleteTask, moveTask } from "@/lib/boardUtils";
import { useState, useEffect } from "react";
import Column from "./Column";
import AddTaskModal from "./AddTaskModal";
import { DndContext, closestCenter, DragEndEvent } from "@dnd-kit/core";
import toast from "react-hot-toast";
import { Search, SlidersHorizontal, Sun, Moon, KanbanSquare } from "lucide-react";

const initialColumns: Columns[] = [
  {
    id: "backlog",
    title: "Backlog",
    tasks: [
      {
        id: "1",
        title: "Design Landing Page",
        description: "Create homepage UI with dark/light mode switches.",
        assignee: "Shiv",
        priority: "High" as const,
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
        title: "Setup API Gateway",
        description: "Connect core backend routers to frontend services.",
        assignee: "John",
        priority: "Medium" as const,
        dueDate: "12 Jul",
        labels: ["Backend"],
      },
    ],
  },
  { id: "progress", title: "In Progress", tasks: [] },
  { id: "review", title: "Review", tasks: [] },
  { id: "done", title: "Done", tasks: [] },
];

export default function Board() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState("");
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Safely initialize dark mode
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });

  // Safely initialize columns data
  const [columns, setColumns] = useState<Columns[]>(() => {
    if (typeof window !== "undefined") {
      const savedBoard = localStorage.getItem("kanban-board");
      if (savedBoard) return JSON.parse(savedBoard);
    }
    return initialColumns;
  });

  // Keep theme synced
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Keep board collection synced
  useEffect(() => {
    localStorage.setItem("kanban-board", JSON.stringify(columns));
  }, [columns]);

  // Handle data loading simulation gracefully
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const addTask = (columnId: string) => {
    setSelectedColumnId(columnId);
    setIsModalOpen(true);
  };

  const editTask = (task: Task, columnId: string) => {
    setEditingTask(task);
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
    if (editingTask) {
      setColumns((prev) =>
        prev.map((column) =>
          column.id === selectedColumnId
            ? {
                ...column,
                tasks: column.tasks.map((t) =>
                  t.id === editingTask.id ? { ...editingTask, ...task } : t
                ),
              }
            : column
        )
      );
      setEditingTask(null);
      setIsModalOpen(false);
      toast.success("Task updated successfully!");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      ...task,
    };

    setColumns((prev) =>
      prev.map((column) =>
        column.id === selectedColumnId
          ? { ...column, tasks: [...column.tasks, newTask] }
          : column
      )
    );
    setIsModalOpen(false);
    toast.success("Task created successfully!");
  };

  const handleDeleteTask = (taskId: string) => {
    setColumns((prev) =>
      prev.map((column) => ({
        ...column,
        tasks: column.tasks.filter((task) => task.id !== taskId),
      }))
    );
    toast.error("Task removed");
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setColumns((prev) =>
      moveTask(prev, active.id.toString(), over.id.toString())
    );
    toast.success("Task updated");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="relative flex items-center justify-center">
          <div className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-blue-400 opacity-75"></div>
          <div className="relative rounded-full h-12 w-12 border-2 border-blue-500 flex items-center justify-center bg-white dark:bg-gray-800 shadow-sm">
            <KanbanSquare size={20} className="text-blue-500" />
          </div>
        </div>
        <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400 tracking-wide animate-pulse">
          Loading workspace...
        </p>
      </div>
    );
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen p-6 md:p-8 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400">
                <KanbanSquare size={24} />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 dark:from-white dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
                Workspace Board
              </h1>
            </div>
            <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
              Streamline actions and track progress efficiently.
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="self-start sm:self-center flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800/60 active:scale-95 transition-all cursor-pointer"
          >
            {darkMode ? <Sun size={15} className="text-amber-500" /> : <Moon size={15} />}
            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>

        {/* Action / Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-8 p-4 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800/60 rounded-2xl shadow-sm">
          {/* Search Inputs */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={16} />
            <input
              aria-label="Search tasks"
              type="text"
              placeholder="Search across title, labels, or owners..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-gray-400 dark:placeholder-gray-500 transition-all"
            />
          </div>

          {/* Selector Filters */}
          <div className="relative w-full sm:w-auto flex items-center gap-2">
            <SlidersHorizontal size={15} className="text-gray-400 dark:text-gray-500 absolute left-3 pointer-events-none" />
            <select
              aria-label="Filter tasks by priority"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full sm:w-48 pl-9 pr-8 py-2 text-sm font-medium rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none cursor-pointer text-gray-700 dark:text-gray-300"
            >
              <option value="All">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
            <div className="absolute right-3 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-500 dark:border-t-gray-400"></div>
          </div>
        </div>

        {/* Drag and Drop Kanban Canvas */}
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-800 items-start">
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
                    task.labels.some((label) => label.toLowerCase().includes(query));

                  const matchesPriority =
                    priorityFilter === "All" || task.priority === priorityFilter;

                  return matchesSearch && matchesPriority;
                })}
                onAddTask={addTask}
                onEditTask={editTask}
                onDeleteTask={handleDeleteTask}
              />
            ))}
          </div>
        </DndContext>

        {/* Component Action Triggers */}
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
    </div>
  );
}