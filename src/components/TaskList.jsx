import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onEdit, onDelete }) => (
  <ul style={{ listStyle: 'none' }}>
    {tasks.map((task) => (
      <li key={task.id}>
        <TaskItem
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          onEditNote={id => {
            const newNote = prompt('Enter note for this task:');
            if (newNote !== null) {
              onEdit(id, newNote);
            }
          }}
        />
      </li>
    ))}
  </ul>
);

export default TaskList;
