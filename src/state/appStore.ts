import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface AppState {
  darkMode: boolean;
  notifications: boolean;
  selectedCategories: string[];
  toggleDarkMode: () => void;
  toggleNotifications: () => void;
  toggleCategorySelection: (categoryId: string) => void;
  isSelectedCategory: (categoryId: string) => boolean;
  clearSelectedCategories: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      darkMode: false,
      notifications: true,
      selectedCategories: ["documents", "transport", "taxes"], // Default popular categories
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      toggleNotifications: () => set((state) => ({ notifications: !state.notifications })),
      toggleCategorySelection: (categoryId: string) => 
        set((state) => ({
          selectedCategories: state.selectedCategories.includes(categoryId)
            ? state.selectedCategories.filter(id => id !== categoryId)
            : [...state.selectedCategories, categoryId]
        })),
      isSelectedCategory: (categoryId: string) => get().selectedCategories.includes(categoryId),
      clearSelectedCategories: () => set({ selectedCategories: [] }),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);