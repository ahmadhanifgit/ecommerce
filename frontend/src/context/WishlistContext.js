import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

/**
 * WishlistProvider
 *
 * Manages wishlist state and exposes wishlist operations via WishlistContext.
 * Wishlist items are automatically persisted to localStorage via the
 * useLocalStorage hook — consistent with how CartContext works.
 */
function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useLocalStorage("wishlistItems", []);

  /** Check if a product is currently in the wishlist */
  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => (item._id || item.id) === productId);
  };

  /**
   * Toggle a product in/out of the wishlist.
   * If it's already there → remove it. If not → add it.
   */
  const toggleWishlist = (product) => {
    const targetId = product._id || product.id;

    setWishlistItems((prev) => {
      const alreadyIn = prev.some((item) => (item._id || item.id) === targetId);
      if (alreadyIn) {
        return prev.filter((item) => (item._id || item.id) !== targetId);
      }
      return [...prev, product];
    });
  };

  /** Remove a specific product by its ID */
  const removeFromWishlist = (productId) => {
    setWishlistItems((prev) =>
      prev.filter((item) => (item._id || item.id) !== productId)
    );
  };

  /** Remove all items from the wishlist */
  const clearWishlist = () => setWishlistItems([]);

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;
