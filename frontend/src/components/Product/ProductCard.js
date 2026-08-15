import { memo, useCallback } from "react";
import "../../styles/ProductCard.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

/**
 * ProductCard
 *
 * Wrapped in React.memo() so it only re-renders when its own props change.
 * Without memo, every parent state change (e.g. a filter toggle) would
 * re-render every card in the grid, even if the product data is identical.
 *
 * IMPORTANT: ALL hooks must be called unconditionally and before any early
 * returns (Rules of Hooks). The `if (!product) return null` guard is placed
 * AFTER all hook declarations.
 */
const ProductCard = memo(function ProductCard({
  product,
  variant = "default",
  showAddToCartButton = false,
}) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  // Derived values — computed after hooks, before the guard, using optional
  // chaining so they're safe even when product is undefined/null.
  const productId    = product?._id || product?.id;
  const productTitle = product?.name || product?.title || "Product";
  const wishlisted   = isInWishlist(productId);

  // useCallback keeps handler references stable across re-renders,
  // which is critical for React.memo to bail out correctly.
  // All useCallback calls must come before the early return guard.
  const handleAddToCart = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      addToCart(product, 1);
    },
    [addToCart, product]
  );

  const handleToggleWishlist = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleWishlist(product);
    },
    [toggleWishlist, product]
  );

  const handleCardClick = useCallback(() => {
    navigate(`/details/${productId}`);
  }, [navigate, productId]);

  const handleCardKeyDown = useCallback(
    (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleCardClick();
      }
    },
    [handleCardClick]
  );

  // Guard clause — MUST come after all hook calls (Rules of Hooks)
  if (!product) return null;

  return (
    <div
      className={`product-card ${variant}`}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
    >
      {/* Wishlist toggle button — overlaid on the image */}
      <button
        type="button"
        className={`wishlist-btn ${wishlisted ? "wishlisted" : ""}`}
        onClick={handleToggleWishlist}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        {wishlisted ? "♥" : "♡"}
      </button>

      {/* loading="lazy" defers off-screen image network requests until
          the card scrolls near the viewport, reducing initial page load. */}
      <img
        src={product.image}
        alt={productTitle}
        className="product-image"
        loading="lazy"
      />

      <div className="product-info">
        <h3>{productTitle}</h3>
        <p className="price">${product.price}</p>
        <p className="category">{product.category}</p>
      </div>

      {showAddToCartButton && (
        <button type="button" className="add-to-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      )}
    </div>
  );
});

export default ProductCard;