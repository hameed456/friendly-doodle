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
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      cartTotal: 0,
      cartCount: 0,
      addToCart: (product: Product, quantity: number) => {
        set((state: CartState) => {
          const existing = state.items.find((i: CartItem) => i.productId === product.id);
          let newItems: CartItem[];
          if (existing) {
            newItems = state.items.map((i: CartItem) =>
              i.productId === product.id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            );
          } else {
            newItems = [...state.items, {
              productId: product.id,
              name: product.name,
              imageUrl: product.imageUrl,
              price: product.price,
              quantity,
            }];
          }
          const cartTotal = newItems.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);
          const cartCount = newItems.reduce((count: number, item: CartItem) => count + item.quantity, 0);
          return { items: newItems, cartTotal, cartCount };
        });
      },
      removeFromCart: (productId: number) => {
        set((state: CartState) => {
          const newItems = state.items.filter((i: CartItem) => i.productId !== productId);
          return {
            items: newItems,
            cartTotal: newItems.reduce((t: number, i: CartItem) => t + i.price * i.quantity, 0),
            cartCount: newItems.reduce((c: number, i: CartItem) => c + i.quantity, 0),
          };
        });
      },
      updateQuantity: (productId: number, quantity: number) => {
        set((state: CartState) => {
          const newItems = quantity > 0
            ? state.items.map((i: CartItem) => i.productId === productId ? { ...i, quantity } : i)
            : state.items.filter((i: CartItem) => i.productId !== productId);
          return {
            items: newItems,
            cartTotal: newItems.reduce((t: number, i: CartItem) => t + i.price * i.quantity, 0),
            cartCount: newItems.reduce((c: number, i: CartItem) => c + i.quantity, 0),
          };
        });
      },
      clearCart: () => set({ items: [], cartTotal: 0, cartCount: 0 }),
    }),
    {
      name: 'khang_cart',
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.cartTotal = state.items.reduce((t, i) => t + i.price * i.quantity, 0);
          state.cartCount = state.items.reduce((c, i) => c + i.quantity, 0);
        }
      },
    }
  )
);
