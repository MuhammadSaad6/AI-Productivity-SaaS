import { create } from 'zustand';
import { HistoryItem } from '@/types/history';

interface HistoryState {
  history: HistoryItem[];
  setHistory: (history: HistoryItem[]) => void;
  addEntry: (entry: HistoryItem) => void;
  deleteEntry: (id: string) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  history: [],
  setHistory: (history) => set({ history }),
  addEntry: (entry) => set((state) => ({ history: [entry, ...state.history] })),
  deleteEntry: (id) => set((state) => ({ history: state.history.filter((entry) => entry.id !== id) })),
  clearHistory: () => set({ history: [] })
}));
