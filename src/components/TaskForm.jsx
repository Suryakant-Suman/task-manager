import React, { useState } from 'react';


const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, notes);
    setTitle('');
    setNotes('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task"
      />
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Add notes (optional)"
        rows={2}
        style={{ resize: 'vertical', borderRadius: 8, border: '1.5px solid #facc15', padding: 8, fontFamily: 'inherit', fontSize: '1em', marginTop: 6, marginBottom: 6 }}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TaskForm;
