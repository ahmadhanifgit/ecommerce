import { createContext, useContext, useCallback, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

/**
 * CartProvider
 *
 * All mutation functions are wrapped in useCallback so their references stay
 * stable across re-renders. This is essential for React.memo on child
 * components (e.g. ProductCard) to actually skip re-renders — if the
 * function references change every render, memo can never bail out.
 *
 * Derived values (cartCount, cartTotal) are memoized with useMemo so they
 * only recompute when cartItems changes.
 */
function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage("cartItems", []);

  const addToCart = useCallback((product, quantity) => {
    const targetId = product._id || product.id;
    const normalizedProduct = {
      ...product,
      id: targetId,
      title: product.name || product.title || "Product",
    };

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => (item._id || item.id) === targetId
      );

      if (existingItem) {
        return prevItems.map((item) =>
          (item._id || item.id) === targetId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prevItems, { ...normalizedProduct, quantity }];
    });
  }, [setCartItems]);

  const removeFromCart = useCallback((id) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => (item._id || item.id) !== id)
    );
  }, [setCartItems]);

  const increaseCartQuantity = useCallback((id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        (item._id || item.id) === id
          ? {
              ...item,
              quantity:
                item.quantity < (item.stock || 99)
                  ? item.quantity + 1
                  : item.quantity,
            }
          : item
      )
    );
  }, [setCartItems]);

  const decreaseCartQuantity = useCallback((id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          (item._id || item.id) === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, [setCartItems]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );

  const contextValue = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      increaseCartQuantity,
      decreaseCartQuantity,
      clearCart,
      cartCount,
      cartTotal,
    }),
    [
      cartItems,
      addToCart,
      removeFromCart,
      increaseCartQuantity,
      decreaseCartQuantity,
      clearCart,
      cartCount,
      cartTotal,
    ]
  );

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;