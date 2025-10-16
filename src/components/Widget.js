import React from 'react';
import { useDispatch } from 'react-redux';
import { removeWidget } from '../features/dashboardSlice';

function Widget({ widget, categoryId }) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    if (window.confirm('Remove this widget?')) {
      dispatch(removeWidget({ categoryId, widgetId: widget.id }));
    }
  };

  return (
    <div className="widget-card">
      <button className="remove" onClick={handleRemove}>✕</button>
      <h4>{widget.name}</h4>
      <p>{widget.text}</p>
    </div>
  );
}

export default Widget;
