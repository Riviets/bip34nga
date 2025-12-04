import { create } from "zustand";

interface FiltersStore {
  categories: string[];
  minPrice: number | null;
  maxPrice: number | null;
  inStockOnly: boolean;

  setCategory: (cat: string, checked: boolean) => void;
  setMinPrice: (value: number | null) => void;
  setMaxPrice: (value: number | null) => void;
  setInStockOnly: (value: boolean) => void;
  resetFilters: () => void;
}

export const useFiltersStore = create<FiltersStore>((set) => ({
  categories: [],
  minPrice: null,
  maxPrice: null,
  inStockOnly: false,

  setCategory: (cat, checked) =>
    set((state) => ({
      categories: checked
        ? [...state.categories, cat]
        : state.categories.filter((c) => c !== cat),
    })),

  setMinPrice: (value) => set({ minPrice: value }),
  setMaxPrice: (value) => set({ maxPrice: value }),
  setInStockOnly: (value) => set({ inStockOnly: value }),

  resetFilters: () =>
    set({
      categories: [],
      minPrice: null,
      maxPrice: null,
      inStockOnly: false,
    }),
}));
