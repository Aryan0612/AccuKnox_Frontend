import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addWidget } from '../features/dashboardSlice';

function AddWidgetForm({ categoryId, onAdded }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Enter widget name');
    dispatch(addWidget({ categoryId, name, text }));
    setName('');
    setText('');
    onAdded();
  };

  return (
    <form className="add-widget" onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Widget name"
      />
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Widget text"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddWidgetForm;
