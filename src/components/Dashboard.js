import React from 'react';
import { useSelector } from 'react-redux';
import Category from './Category';

function Dashboard({ search }) {
  const categories = useSelector((state) => state.dashboard.categories);
  const allWidgets = useSelector((state) => state.dashboard.allWidgets);

  if (search.trim()) {
    const q = search.toLowerCase();
    const matches = allWidgets.filter(
      (w) => (w.name + w.text).toLowerCase().includes(q)
    );

    return (
      <div className="search-results">
        <h2>Search results for "{search}"</h2>
        {matches.length === 0 ? (
          <p>No widgets found</p>
        ) : (
          matches.map((m) => (
            <div key={m.id} className="search-item">
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </div>
          ))
        )}
      </div>
    );
  }

  return (
    <div className="dashboard">
      {categories.map((cat) => (
        <Category key={cat.id} category={cat} />
      ))}
    </div>
  );
}

export default Dashboard;
