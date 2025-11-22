import { create } from 'zustand'

export const useCart = create((set, get) => ({
  items: [],
  add: (id) => set((s) => (s.items.includes(id) ? s : { items: [...s.items, id] })),
  remove: (id) => set((s) => ({ items: s.items.filter((x) => x !== id) })),
  has: (id) => get().items.includes(id),
  clear: () => set({ items: [] }),
}))
