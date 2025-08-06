
# Task Manager React App

>A beautiful, responsive, and interactive task manager built with React and Vite. Organize your tasks, add sticky notes, track completion, and enjoy a modern detective-wall inspired UI.

## Features

- Add, edit, and delete tasks
- Mark tasks as complete/incomplete
- Add and edit sticky notes for each task (with multi-line support)
- Completion stats and progress bar
- Responsive grid layout (up to 5 tasks per row on large screens)
- Detective wall-inspired colorful background and sticky note design
- Modern, accessible, and mobile-friendly UI

## Screenshots

![Task Manager Screenshot](screenshot.png)

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/Task-Manager.git
   cd Task-Manager
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

- **Add Task:** Enter a task title and (optionally) notes, then click Add.
- **Edit Task:** Click Edit to change the title or notes.
- **Add/Edit Note:** Use the Add/Edit Note button on each task for quick note updates.
- **Delete Task:** Remove a task with the Delete button.
- **Mark Complete:** Use the checkbox to mark a task as done.
- **Responsive:** Works great on desktop, tablet, and mobile.

## Project Structure

- `src/components/TaskForm.jsx` — Form for adding new tasks and notes
- `src/components/TaskList.jsx` — Renders the list of tasks
- `src/components/TaskItem.jsx` — Individual task with actions and notes
- `src/App.jsx` — Main app logic and state
- `src/App.css` — All custom styles

## Customization

- Change the color scheme in `App.css` for a different vibe
- Extend with user authentication, due dates, or drag-and-drop
- Connect to a backend for persistent storage

## License

This project is open source and free to use for your portfolio or personal productivity!
