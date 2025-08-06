
import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (title, notes = '') => {
    setTasks([
      ...tasks,
      { id: Date.now(), title, completed: false, notes },
    ]);
  };

  const handleToggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleEditTask = (id, newNote = null) => {
    const taskToEdit = tasks.find(task => task.id === id);
    if (newNote !== null) {
      setTasks(tasks.map(task =>
        task.id === id ? { ...task, notes: newNote } : task
      ));
      return;
    }
    // Edit both title and notes
    const newTitle = prompt('Edit task title:', taskToEdit.title);
    const newNotes = prompt('Edit task notes:', taskToEdit.notes || '');
    if (newTitle !== null && newNotes !== null) {
      setTasks(tasks.map(task =>
        task.id === id ? { ...task, title: newTitle, notes: newNotes } : task
      ));
    }
  };

  // Completion stats
  const completedCount = tasks.filter(t => t.completed).length;
  const percent = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="app-container">
      <h1>Task Manager</h1>
      <div style={{ marginBottom: 16 }}>
        <div className="completion-stats">Completion: {percent}% ({completedCount}/{tasks.length})</div>
        <div style={{ background: '#e5e7eb', borderRadius: 6, height: 10, width: '100%' }}>
          <div style={{ width: percent + '%', height: '100%', background: '#2563eb', borderRadius: 6, transition: 'width 0.3s' }}></div>
        </div>
      </div>
      <TaskForm onAdd={handleAddTask} />
      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}

export default App;
