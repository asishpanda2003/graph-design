import { create } from 'zustand';
import initialConfig from '../data/dashboardConfig.json';

const getInitialState = () => {
  try {
    const storedState = localStorage.getItem('dashboardState');
    return storedState ? JSON.parse(storedState) : initialConfig;
  } catch (error) {
    console.error("Failed to parse localStorage state:", error);
    return initialConfig;
  }
};

const useDashboardStore = create((set) => ({
  dashboard: getInitialState(),

  addWidget: (categoryId, widget) => set((state) => {
    const newDashboard = { ...state.dashboard };
    const targetCategory = newDashboard.categories.find(cat => cat.id === categoryId);
    if (targetCategory && !targetCategory.widgets.some(w => w.id === widget.id)) {
      targetCategory.widgets.push(widget);
    }
    localStorage.setItem('dashboardState', JSON.stringify(newDashboard));
    return { dashboard: newDashboard };
  }),

  removeWidget: (categoryId, widgetId) => set((state) => {
    const newDashboard = { ...state.dashboard };
    const targetCategory = newDashboard.categories.find(cat => cat.id === categoryId);
    if (targetCategory) {
      targetCategory.widgets = targetCategory.widgets.filter(w => w.id !== widgetId);
    }
    localStorage.setItem('dashboardState', JSON.stringify(newDashboard));
    return { dashboard: newDashboard };
  })
}));

export default useDashboardStore;