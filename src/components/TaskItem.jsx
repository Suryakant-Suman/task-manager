import React from 'react';

const TaskItem = ({ task, onToggle, onEdit, onDelete, onEditNote }) => (
  <div className={`task-item${task.completed ? ' completed' : ''}`}>
    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => onToggle(task.id)}
      aria-label="Mark as complete"
    />
    <div style={{ flex: 1 }}>
      <span>{task.title}</span>
      {task.notes && (
        <div className="sticky-note">{task.notes}</div>
      )}
    </div>
    <button onClick={() => onEdit(task.id)}>Edit</button>
    <button onClick={() => onDelete(task.id)}>Delete</button>
    <button onClick={() => onEditNote(task.id)} style={{ background: '#facc15', color: '#7c5e00', marginTop: 6 }}>Add/Edit Note</button>
  </div>
);

export default TaskItem;
