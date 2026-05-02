import { create } from 'zustand';

// Example store - customize as needed
export const useAppStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));