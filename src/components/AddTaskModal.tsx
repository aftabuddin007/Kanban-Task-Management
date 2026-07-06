"use client";

import { useState } from "react";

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
}

export default function AddTaskModal({
  isOpen,
  onClose,
  onSave,
}: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [dueDate, setDueDate] = useState("");
  const [labels, setLabels] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 w-[450px]">

        <h2 className="text-2xl font-bold mb-4">
          Add New Task
        </h2>

        <input
          className="w-full border p-2 rounded mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full border p-2 rounded mb-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded mb-3"
          placeholder="Assignee"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        />

        <select
          className="w-full border p-2 rounded mb-3"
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
          className="w-full border p-2 rounded mb-3"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded mb-5"
          placeholder="Labels (comma separated)"
          value={labels}
          onChange={(e) => setLabels(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300"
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