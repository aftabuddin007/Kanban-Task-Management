# 🚀 Kanban Task Management

A modern Kanban Task Management application built with **Next.js**, **TypeScript**, **Tailwind CSS**, **dnd-kit**, and **Framer Motion**. The application allows users to manage tasks efficiently using a clean drag-and-drop interface with persistent local storage.

## 🌐 Live Demo

**Application:** https://kanban-task-management-six.vercel.app/

---

# ✨ Features

- ✅ Five Kanban columns
  - Backlog
  - Todo
  - In Progress
  - Review
  - Done

- ✅ Add new tasks

- ✅ Edit existing tasks

- ✅ Delete tasks

- ✅ Drag and drop tasks between columns

- ✅ Search tasks by
  - Title
  - Description
  - Assignee
  - Labels

- ✅ Filter tasks by priority
  - High
  - Medium
  - Low

- ✅ Dark / Light mode

- ✅ Persistent data using Local Storage

- ✅ Toast notifications for user actions

- ✅ Responsive design for desktop and mobile

- ✅ Loading state

- ✅ Error state

- ✅ Smooth animations using Framer Motion

---

# 🛠 Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- dnd-kit
- Framer Motion
- React Hot Toast

---

# 📦 Setup Instructions

### 1. Clone the repository

```bash
git clone [<your-repository-url>](https://github.com/aftabuddin007/Kanban-Task-Management)
```

### 2. Navigate to the project

```bash
cd Kanban-Task-Management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Open the application

```
http://localhost:3000
```

---

# 🧠 Technical Decisions

### Next.js

I chose Next.js because it provides a well-structured React framework with excellent developer experience and built-in optimization.

### TypeScript

TypeScript was used to improve code reliability through static typing and better developer tooling.

### dnd-kit

I selected **dnd-kit** because it is lightweight, highly customizable, and provides excellent support for drag-and-drop interactions without unnecessary complexity.

### Tailwind CSS

Tailwind CSS allowed me to rapidly build a consistent, responsive, and modern user interface while keeping styles maintainable.

### Local Storage

Instead of introducing a backend, task data is stored in Local Storage. This keeps the application simple while ensuring data persists after page refreshes.

### Framer Motion

Framer Motion was added to improve the user experience through subtle animations such as task appearance, hover effects, and smoother UI interactions.

---

# ⚡ Challenges Faced

### Drag and Drop Between Columns

The most challenging part of the project was implementing drag-and-drop functionality across multiple columns. Managing the source column, destination column, and updating the application state correctly required careful handling of task movement.

### Event Handling

While integrating drag-and-drop, click events for Edit and Delete conflicted with drag events. This was resolved by preventing event propagation on the action buttons.

### Editing Tasks

Initially, editing a task created a duplicate task instead of updating the existing one. I solved this by maintaining an editing state and replacing the matching task instead of creating a new object.

### State Management

Managing multiple features such as search, filtering, drag-and-drop, dark mode, and local storage together required keeping the application state organized and avoiding unnecessary re-renders.

---

# 🚀 Future Improvements

Given additional time, I would improve the project by adding:

- User authentication
- Backend database integration
- Real-time collaboration
- Due date reminders
- File attachments
- Comments on tasks
- Activity history
- Task sorting within columns
- Advanced filtering options
- Unit and integration testing
- Accessibility improvements following WCAG guidelines

---

# 📁 Project Structure

```
src/
│
├── app/
├── components/
│   ├── Board.tsx
│   ├── Column.tsx
│   ├── TaskCard.tsx
│   ├── AddTaskModal.tsx
│   ├── DraggableTask.tsx
│   └── DroppableColumn.tsx
│
├── lib/
├── types/
└── utils/
```

---

# 🎯 Key Highlights

- Modern and responsive interface
- Fully functional CRUD operations
- Smooth drag-and-drop interaction
- Persistent task storage
- Search and priority filtering
- Dark/Light theme support
- Clean component-based architecture
- Type-safe implementation with TypeScript

