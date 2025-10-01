import create from 'zustand'

export const useDashboardStore = create(set => ({
  widgets: [],             // array of { id, type, config, layout }
  layout: [],              // react-grid-layout layout array
  addWidget: (w) => set(s => ({ widgets: [...s.widgets, w] })),
  updateWidget: (id, patch) => set(s => ({ widgets: s.widgets.map(w => w.id === id ? {...w, ...patch} : w) })),
  setLayout: (layout) => set({ layout }),
  setWidgets: (widgets) => set({ widgets }),
}))
