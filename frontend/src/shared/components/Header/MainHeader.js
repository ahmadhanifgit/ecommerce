import SearchBar from "./SearchBar";
import { Link } from "react-router-dom";
import { useCart } from "../../../features/cart/CartContext";
import { useWishlist } from "../../../features/wishlist/WishlistContext";

function MainHeader() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <div className="main-header">
      <h1 className="logo">ShopEase</h1>

      <SearchBar />

      <div className="header-icons">
        <Link to="/wishlist" className="cart-icon wishlist-icon">
          <span>♡</span>
          {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
        </Link>

        <Link to="/cart" className="cart-icon">
          <span>🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </div>
  );
}

export default MainHeader;
