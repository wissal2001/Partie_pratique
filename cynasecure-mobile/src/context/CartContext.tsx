// src/context/CartContext.tsx - Gestion du panier

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Service } from '../lib/services';

export interface CartItem {
  service: Service;
  billing: 'monthly' | 'yearly';
}

interface CartContextType {
  items: CartItem[];
  addToCart: (service: Service) => void;
  removeFromCart: (serviceId: string) => void;
  toggleBilling: (serviceId: string) => void;
  clearCart: () => void;
  isInCart: (serviceId: string) => boolean;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((service: Service) => {
    setItems((prev) => {
      if (prev.find((item) => item.service.id === service.id)) return prev;
      return [...prev, { service, billing: 'monthly' }];
    });
  }, []);

  const removeFromCart = useCallback((serviceId: string) => {
    setItems((prev) => prev.filter((item) => item.service.id !== serviceId));
  }, []);

  const toggleBilling = useCallback((serviceId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.service.id === serviceId
          ? { ...item, billing: item.billing === 'monthly' ? 'yearly' : 'monthly' }
          : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const isInCart = useCallback(
    (serviceId: string) => items.some((item) => item.service.id === serviceId),
    [items],
  );

  const total = items.reduce(
    (sum, item) => sum + (item.billing === 'monthly' ? item.service.price : item.service.priceYearly),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        toggleBilling,
        clearCart,
        isInCart,
        total,
        count: items.length,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
