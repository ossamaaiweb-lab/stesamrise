import React, { createContext, useContext, useEffect, useState } from 'react';
import { trackMetaAddToCart } from '../lib/metaPixel';
import { Product, QuoteItem } from '../shared/catalogTypes';

interface QuoteContextValue {
  items: QuoteItem[];
  totalCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variant?: string, quantity?: number) => void;
  updateQuantity: (productId: string, variant: string, quantity: number) => void;
  removeItem: (productId: string, variant: string) => void;
  clearItems: () => void;
}

const QUOTE_STORAGE_KEY = 'stesamrise_quote_list';
const LEGACY_QUOTE_STORAGE_KEY = 'atlasfix_quote_list';

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>(() => {
    try {
      const raw =
        window.localStorage.getItem(QUOTE_STORAGE_KEY) ||
        window.localStorage.getItem(LEGACY_QUOTE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const addItem = (product: Product, variant?: string, quantity = 1) => {
    const selectedVariant = variant || product.variants[0] || 'Standard';
    const safeQty = Math.max(1, Math.min(10000, Math.round(Number(quantity) || 1)));
    trackMetaAddToCart(product, safeQty);

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variant === selectedVariant
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(10000, updated[existingIndex].quantity + safeQty),
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          reference: product.reference,
          name: product.name,
          variant: selectedVariant,
          quantity: safeQty,
          priceMad: product.priceMad,
          priceUnit: product.priceUnit,
          image: product.image,
        },
      ];
    });
  };

  const updateQuantity = (productId: string, variant: string, quantity: number) => {
    const safeQty = Math.max(1, Math.min(10000, Math.round(Number(quantity) || 1)));
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variant === variant
          ? { ...item, quantity: safeQty }
          : item
      )
    );
  };

  const removeItem = (productId: string, variant: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variant === variant))
    );
  };

  const clearItems = () => setItems([]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <QuoteContext.Provider
      value={{
        items,
        totalCount,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearItems,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return ctx;
}
