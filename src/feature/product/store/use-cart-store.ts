import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  items: {
    id: number;
    quantity: number;
  }[];

  addItem: (id: number) => void;

  removeItem: (id: number) => void;

  deleteItem: (id: number) => void;

  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (id) =>
        set((state) => {
          const existingItem = state.items.find((item) => item.id === id);

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            };
          }

          return {
            items: [...state.items, { id, quantity: 1 }],
          };
        }),

      removeItem: (id) =>
        set((state) => {
          return {
            items: state.items
              .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
              .filter((item) => item.quantity > 0),
          };
        }),

      deleteItem: (id) =>
        set((state) => {
          return {
            items: state.items.filter((item) => item.id !== id),
          };
        }),

      clearCart: () => set({ items: [] }),
    }),

    { name: 'cart-storage' },
  ),
);
