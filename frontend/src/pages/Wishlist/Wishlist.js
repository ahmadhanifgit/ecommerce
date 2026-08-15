import { useCallback } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import "../../styles/Wishlist.css";

function Wishlist() {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  /** Move a product from wishlist to cart, then remove it from wishlist */
  const handleMoveToCart = useCallback((product) => {
    addToCart(product, 1);
    removeFromWishlist(product._id || product.id);
  }, [addToCart, removeFromWishlist]);

  // --- Empty state ---
  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page empty-wishlist">
        <div className="empty-wishlist-icon">♡</div>
        <h1>Your Wishlist is Empty</h1>
        <p>Save products you love and come back to them anytime.</p>
        <Link to="/listings" className="wishlist-shop-btn">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <div>
          <h1>My Wishlist</h1>
          <p className="wishlist-count">{wishlistItems.length} saved item{wishlistItems.length !== 1 ? "s" : ""}</p>
        </div>

        <button className="wishlist-clear-btn" onClick={clearWishlist}>
          Clear All
        </button>
      </div>

      <div className="wishlist-grid">
        {wishlistItems.map((item) => {
          const itemId = item._id || item.id;
          const title = item.name || item.title || "Product";
          const image = item.image || "https://via.placeholder.com/200?text=No+Image";

          return (
            <div className="wishlist-card" key={itemId}>
              {/* Product image — clicking navigates to details */}
              <Link to={`/details/${itemId}`} className="wishlist-card-img-link">
                <img
                  src={image}
                  alt={title}
                  className="wishlist-card-img"
                  loading="lazy"
                />
              </Link>

              <div className="wishlist-card-body">
                <Link to={`/details/${itemId}`} className="wishlist-card-title">
                  <h3>{title}</h3>
                </Link>

                <p className="wishlist-card-category">{item.category}</p>

                <p className="wishlist-card-price">${item.price}</p>

                <div className="wishlist-card-actions">
                  {/* Move to Cart — one click moves product to cart and removes from wishlist */}
                  <button
                    className="wishlist-move-btn"
                    onClick={() => handleMoveToCart(item)}
                  >
                    🛒 Move to Cart
                  </button>

                  {/* Remove from wishlist */}
                  <button
                    className="wishlist-remove-btn"
                    onClick={() => removeFromWishlist(itemId)}
                    aria-label={`Remove ${title} from wishlist`}
                  >
                    ✕ Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="wishlist-footer">
        <Link to="/listings" className="wishlist-continue-btn">
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default Wishlist;
