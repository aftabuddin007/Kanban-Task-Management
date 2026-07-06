export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  labels: string[];
}

export interface Columns {
  id: string;
  title: string;
  tasks: Task[];
}