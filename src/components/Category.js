import React, { useState } from 'react';
import Widget from './Widget';
import AddWidgetForm from './AddWidgetForm';

function Category({ category }) {
  const [showAdd, setShowAdd] = useState(false);

  return (
    <section className="category">
      <div className="cat-header">
        <h2>{category.name}</h2>
        <button onClick={() => setShowAdd(!showAdd)}>
          {showAdd ? 'Close' : '+ Add Widget'}
        </button>
      </div>

      {showAdd && (
        <AddWidgetForm categoryId={category.id} onAdded={() => setShowAdd(false)} />
      )}

      <div className="widgets">
        {category.widgets.length === 0 ? (
          <p>No widgets here</p>
        ) : (
          category.widgets.map((w) => (
            <Widget key={w.id} widget={w} categoryId={category.id} />
          ))
        )}
      </div>
    </section>
  );
}

export default Category;
