import { memo, useCallback } from "react";
import "./ProductCard.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../cart/CartContext";
import { useWishlist } from "../wishlist/WishlistContext";

const ProductCard = memo(function ProductCard({
  product,
  variant = "default",
  showAddToCartButton = false,
}) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const productId    = product?._id || product?.id;
  const productTitle = product?.name || product?.title || "Product";
  const wishlisted   = isInWishlist(productId);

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

  if (!product) return null;

  return (
    <div
      className={`product-card ${variant}`}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
    >
      <button
        type="button"
        className={`wishlist-btn ${wishlisted ? "wishlisted" : ""}`}
        onClick={handleToggleWishlist}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        {wishlisted ? "♥" : "♡"}
      </button>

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
