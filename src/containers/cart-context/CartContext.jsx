import { createContext, useContext, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { getFromStorage, saveToStorage } from '../../utils/helpers';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => getFromStorage('sitback-cart', []));

  const persist = useCallback((items) => {
    saveToStorage('sitback-cart', items);
    setCartItems(items);
  }, []);

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updated = [...prev, { ...product, quantity: 1 }];
      }
      saveToStorage('sitback-cart', updated);
      return updated;
    });
  }, []);

  const increaseQuantity = useCallback((productId) => {
    setCartItems((prev) => {
      const updated = prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      );
      saveToStorage('sitback-cart', updated);
      return updated;
    });
  }, []);

  const decreaseQuantity = useCallback((productId) => {
    setCartItems((prev) => {
      const updated = prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
      saveToStorage('sitback-cart', updated);
      return updated;
    });
  }, []);

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, increaseQuantity, decreaseQuantity, clearCart, totalAmount }}
    >
      {children}
    </CartContext.Provider>
  );
};

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export default CartContext;
