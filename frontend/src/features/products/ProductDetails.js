import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import "./ProductDetails.css";
import "../wishlist/Wishlist.css";
import { useCart } from "../cart/CartContext";
import { useWishlist } from "../wishlist/WishlistContext";
import useFetch from "../../shared/hooks/useFetch";

const API_BASE_URL =
  process.env.REACT_APP_API_URL ||
  "https://ecommercestore-frontend-backend.onrender.com/api/products";

const ProductDetails = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const productUrl = id ? `${API_BASE_URL}/${id}` : null;
  const { data: productRaw, loading, error, refetch } = useFetch(productUrl);

  const product = useMemo(() => {
    if (!productRaw) return null;
    const p = productRaw.data || productRaw;
    if (!p._id && !p.id) return null;
    return p;
  }, [productRaw]);

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  const allProductsUrl = product ? API_BASE_URL : null;
  const { data: allProductsRaw } = useFetch(allProductsUrl);

  const relatedProducts = useMemo(() => {
    if (!allProductsRaw || !product) return [];
    const allProducts = Array.isArray(allProductsRaw)
      ? allProductsRaw
      : allProductsRaw.data || [];
    return allProducts
      .filter(
        (item) =>
          item.category === product.category &&
          (item._id || item.id) !== (product._id || product.id)
      )
      .slice(0, 4);
  }, [allProductsRaw, product]);

  const increaseQuantity = () => {
    if (product && quantity < (product.stock || 99)) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-details-page">
        <div className="error-state">
          <h3>⚠️ Unable to Load Product</h3>
          <p>{error || "Product not found"}</p>
          <div style={{ display: "flex", gap: "10px" }}>
            <button className="retry-btn" onClick={refetch}>
              Try Again
            </button>
            <Link to="/listings" className="back-btn" style={{ margin: 0 }}>
              ← Back to Listings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const title = product.name || product.title || "Product";
  const oldPrice = product.oldPrice || Math.round(product.price * 1.15);
  const stock = product.stock !== undefined ? product.stock : 10;
  const image = product.image || "https://via.placeholder.com/450?text=No+Image";

  return (
    <div className="product-details-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/listings">Listings</Link> /{" "}
        <strong>{title}</strong>
      </div>

      <Link to="/listings" className="back-btn">
        ← Back to Listings
      </Link>

      <div className="product-details-container">
        <div className="product-image-section">
          <img src={image} alt={title} className="product-image" loading="lazy" />
        </div>

        <div className="product-info-section">
          <h1>{title}</h1>

          <p className="category">
            Category: <strong>{product.category}</strong>
          </p>

          <div className="price-section">
            <span className="current-price">${product.price}</span>
            {oldPrice > product.price && (
              <span className="old-price">${oldPrice}</span>
            )}
          </div>

          <div className="stock">
            {stock > 0 ? `In Stock (${stock} available)` : "Out of Stock"}
          </div>

          <p className="description">{product.description}</p>

          <div className="quantity-selector">
            <button onClick={decreaseQuantity} disabled={quantity === 1}>
              −
            </button>
            <span>{quantity}</span>
            <button onClick={increaseQuantity} disabled={quantity >= stock}>
              +
            </button>
          </div>

          <div className="product-detail-actions">
            <button
              className="add-cart-btn"
              disabled={stock <= 0}
              onClick={() => {
                addToCart(product, quantity);
                setQuantity(1);
              }}
            >
              {stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>

            <button
              className={`detail-wishlist-btn ${isInWishlist(product._id || product.id) ? "wishlisted" : ""}`}
              onClick={() => toggleWishlist(product)}
              aria-label={isInWishlist(product._id || product.id) ? "Remove from wishlist" : "Save to wishlist"}
            >
              {isInWishlist(product._id || product.id) ? "♥ Saved" : "♡ Save"}
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Related Products</h2>
          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <Link
                key={item._id || item.id}
                to={`/details/${item._id || item.id}`}
                className="related-link"
              >
                <ProductCard product={item} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
