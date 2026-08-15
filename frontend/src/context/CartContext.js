import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

/**
 * CartProvider
 *
 * Manages cart state and exposes cart operations via CartContext.
 * Cart items are automatically persisted to localStorage via the
 * useLocalStorage hook — no manual read/write boilerplate needed.
 */
function CartProvider({ children }) {
  // useLocalStorage replaces the manual useState initializer + useEffect sync.
  // It reads "cartItems" from localStorage on first render and writes back
  // automatically on every state change.
  const [cartItems, setCartItems] = useLocalStorage("cartItems", []);

  const addToCart = (product, quantity) => {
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
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          ...normalizedProduct,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => (item._id || item.id) !== id)
    );
  };

  const increaseCartQuantity = (id) => {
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
  };

  const decreaseCartQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          (item._id || item.id) === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseCartQuantity,
        decreaseCartQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;