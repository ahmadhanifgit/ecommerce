import { createContext, useContext, useCallback, useMemo } from "react";
import useLocalStorage from "../../shared/hooks/useLocalStorage";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useLocalStorage("wishlistItems", []);

  const isInWishlist = useCallback(
    (productId) => wishlistItems.some((item) => (item._id || item.id) === productId),
    [wishlistItems]
  );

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

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prev) =>
      prev.filter((item) => (item._id || item.id) !== productId)
    );
  }, [setWishlistItems]);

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
