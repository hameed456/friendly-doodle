import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@workspace/api-client-react';

export interface CartItem {
  productId: number;
  name: string;
  imageUrl?: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  cartTotal: number;
  cartCount: number;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

function calcTotals(items: CartItem[]) {
  return {
    cartTotal: items.reduce((t, i) => t + i.price * i.quantity, 0),
    cartCount: items.reduce((c, i) => c + i.quantity, 0),
  };
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      cartTotal: 0,
      cartCount: 0,
      addToCart: (product: Product, quantity: number) => {
        set((state: CartState) => {
          const existing = state.items.find((i) => i.productId === product.id);
          const newItems: CartItem[] = existing
            ? state.items.map((i) =>
                i.productId === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              )
            : [
                ...state.items,
                {
                  productId: product.id,
                  name: product.name,
                  imageUrl: product.imageUrl,
                  price: product.price,
                  quantity,
                },
              ];
          return { items: newItems, ...calcTotals(newItems) };
        });
      },
      removeFromCart: (productId: number) => {
        set((state: CartState) => {
          const newItems = state.items.filter((i) => i.productId !== productId);
          return { items: newItems, ...calcTotals(newItems) };
        });
      },
      updateQuantity: (productId: number, quantity: number) => {
        set((state: CartState) => {
          const newItems =
            quantity > 0
              ? state.items.map((i) =>
                  i.productId === productId ? { ...i, quantity } : i
                )
              : state.items.filter((i) => i.productId !== productId);
          return { items: newItems, ...calcTotals(newItems) };
        });
      },
      clearCart: () => set({ items: [], cartTotal: 0, cartCount: 0 }),
    }),
    { name: 'khang_cart' }
  )
);
