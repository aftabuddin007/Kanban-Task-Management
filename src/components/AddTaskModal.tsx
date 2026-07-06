"use client";

import { Task } from "@/types/board";
import { useEffect, useState } from "react";

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;

  onSave: (task: {
    title: string;
    description: string;
    assignee: string;
    priority: "High" | "Medium" | "Low";
    dueDate: string;
    labels: string[];
  }) => void;

  task?: Task | null;

  darkMode: boolean;
}

export default function AddTaskModal({
  isOpen,
  onClose,
  onSave,
  task,
  darkMode,
}: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [dueDate, setDueDate] = useState("");
  const [labels, setLabels] = useState("");

  
useEffect(() => {
  if (task) {
    setTitle(task.title);
    setDescription(task.description);
    setAssignee(task.assignee);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setLabels(task.labels.join(", "));
  } else {
    setTitle("");
    setDescription("");
    setAssignee("");
    setPriority("Medium");
    setDueDate("");
    setLabels("");
  }
}, [task, isOpen]);
if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
     <div
  className={`rounded-xl p-6 w-[450px] transition-colors duration-300 ${
    darkMode
      ? "bg-gray-800 text-white"
      : "bg-white text-gray-900"
  }`}
>

        <h2 className="text-2xl font-bold mb-4">
  {task ? "Edit Task" : "Add New Task"}
</h2>

        <input
         className={`w-full border rounded p-2 mb-3 transition-colors ${
  darkMode
    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
    : "bg-white border-gray-300 text-black"
}`}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className={`w-full border rounded p-2 mb-3 ${
  darkMode
    ? "bg-gray-700 border-gray-600 text-white"
    : "bg-white border-gray-300 text-black"
}`}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
         className={`w-full border rounded p-2 mb-3 ${
  darkMode
    ? "bg-gray-700 border-gray-600 text-white"
    : "bg-white border-gray-300 text-black"
}`}
          placeholder="Assignee"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        />

        <select
         className={`w-full border rounded p-2 mb-3 ${
  darkMode
    ? "bg-gray-700 border-gray-600 text-white"
    : "bg-white border-gray-300 text-black"
}`}
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "High" | "Medium" | "Low")
          }
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <input
          type="date"
         className={`w-full border rounded p-2 mb-3 ${
  darkMode
    ? "bg-gray-700 border-gray-600 text-white"
    : "bg-white border-gray-300 text-black"
}`}
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <input
         className={`w-full border rounded p-2 mb-3 ${
  darkMode
    ? "bg-gray-700 border-gray-600 text-white"
    : "bg-white border-gray-300 text-black"
}`}
          placeholder="Labels (comma separated)"
          value={labels}
          onChange={(e) => setLabels(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-red-500"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onSave({
                title,
                description,
                assignee,
                priority,
                dueDate,
                labels: labels.split(",").map((l) => l.trim()),
              });

              onClose();
            }}
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}