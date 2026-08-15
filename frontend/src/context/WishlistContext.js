import { createContext, useContext, useCallback, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

/**
 * WishlistProvider
 *
 * All mutation functions are wrapped in useCallback so their references stay
 * stable across re-renders. This is essential for React.memo on ProductCard
 * to actually skip re-renders when wishlist state changes affect only the
 * count badge but not the specific product being rendered.
 *
 * The context value object itself is memoized with useMemo so consumers
 * only re-render when wishlistItems (or derived values) actually change.
 */
function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useLocalStorage("wishlistItems", []);

  /** Check if a product is currently in the wishlist */
  const isInWishlist = useCallback(
    (productId) => wishlistItems.some((item) => (item._id || item.id) === productId),
    [wishlistItems]
  );

  /**
   * Toggle a product in/out of the wishlist.
   * If it's already there → remove it. If not → add it.
   */
  const toggleWishlist = useCallback((product) => {
    const targetId = product._id || product.id;

    setWishlistItems((prev) => {
      const alreadyIn = prev.some((item) => (item._id || item.id) === targetId);
      if (alreadyIn) {
        return prev.filter((item) => (item._id || item.id) !== targetId);
      }
      return [...prev, product];
    });
  }, [setWishlistItems]);

  /** Remove a specific product by its ID */
  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prev) =>
      prev.filter((item) => (item._id || item.id) !== productId)
    );
  }, [setWishlistItems]);

  /** Remove all items from the wishlist */
  const clearWishlist = useCallback(() => setWishlistItems([]), [setWishlistItems]);

  const wishlistCount = wishlistItems.length;

  const contextValue = useMemo(
    () => ({
      wishlistItems,
      wishlistCount,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
    }),
    [
      wishlistItems,
      wishlistCount,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
    ]
  );

  return (
    <WishlistContext.Provider value={contextValue}>
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;
