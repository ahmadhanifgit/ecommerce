import "../../styles/ProductCard.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

function ProductCard({ product, variant = "default", showAddToCartButton = false }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  if (!product) return null;

  const productId = product._id || product.id;
  const productTitle = product.name || product.title || "Product";
  const wishlisted = isInWishlist(productId);

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlist(product);
  };

  const handleCardClick = () => {
    navigate(`/details/${productId}`);
  };

  const handleCardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  };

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

      <img
        src={product.image}
        alt={productTitle}
        className="product-image"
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
}

export default ProductCard;