import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addCategory } from '../features/dashboardSlice';

function AddCategoryPanel() {
  const [name, setName] = useState('');
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.dashboard.categories);

  const handleAdd = () => {
    if (!name.trim()) return alert('Enter category name');
    dispatch(addCategory({ name }));
    setName('');
  };

  return (
    <div className="add-cat">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New category name"
      />
      <button onClick={handleAdd}>Add Category</button>

      <ul>
        {categories.map((c) => (
          <li key={c.id}>
            {c.name} ({c.widgets.length})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AddCategoryPanel;
