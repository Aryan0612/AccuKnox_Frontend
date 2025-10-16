import { createSlice } from '@reduxjs/toolkit';
import initialData from '../data/dashboard.json';
import { v4 as uuidv4 } from 'uuid';

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: initialData,
  reducers: {
    addWidget: (state, action) => {
      const cat = state.categories.find(c => c.id === action.payload.categoryId);
      if (!cat) return;
      const newWidget = {
        id: uuidv4(),
        name: action.payload.name,
        text: action.payload.text,
      };
      cat.widgets.push(newWidget);
      state.allWidgets.push({ ...newWidget, categoryId: cat.id });
    },
    removeWidget: (state, action) => {
      const cat = state.categories.find(c => c.id === action.payload.categoryId);
      if (!cat) return;
      cat.widgets = cat.widgets.filter(w => w.id !== action.payload.widgetId);
      state.allWidgets = state.allWidgets.filter(w => w.id !== action.payload.widgetId);
    },
    addCategory: (state, action) => {
      state.categories.push({
        id: uuidv4(),
        name: action.payload.name,
        widgets: [],
      });
    },
  },
});

export const { addWidget, removeWidget, addCategory } = dashboardSlice.actions;
export default dashboardSlice.reducer;
