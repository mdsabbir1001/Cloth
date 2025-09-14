import { useState, useCallback } from 'react';
import { CartItem, Product } from '../types';

export const useCart = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((product: Product, options: { size?: string; color?: string } = {}) => {
    setItems(prev => {
      const existingItem = prev.find(
        item => item.id === product.id && 
        item.selectedSize === options.size && 
        item.selectedColor === options.color
      );

      if (existingItem) {
        return prev.map(item =>
          item === existingItem ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prev, {
        ...product,
        quantity: 1,
        selectedSize: options.size,
        selectedColor: options.color
      }];
    });
  }, []);

  const removeItem = useCallback((id: string, size?: string, color?: string) => {
    setItems(prev => prev.filter(item => 
      !(item.id === id && item.selectedSize === size && item.selectedColor === color)
    ));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number, size?: string, color?: string) => {
    if (quantity <= 0) {
      removeItem(id, size, color);
      return;
    }

    setItems(prev => prev.map(item =>
      item.id === id && item.selectedSize === size && item.selectedColor === color
        ? { ...item, quantity }
        : item
    ));
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return {
    items,
    isOpen,
    setIsOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice
  };
};