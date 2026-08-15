import { lazy, Suspense } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";

import CartProvider from "./context/CartContext";
import WishlistProvider from "./context/WishlistContext";
import AuthProvider from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import { Routes, Route } from "react-router-dom";

/**
 * Page-level lazy imports
 *
 * React.lazy() splits each page into its own JS chunk. The browser only
 * downloads a page's bundle the first time the user navigates to it,
 * rather than downloading everything upfront.
 *
 * Header, Footer, Providers, ProtectedRoute, and ErrorBoundary are NOT
 * lazy-loaded — they must be available immediately on every route.
 */
const Home            = lazy(() => import("./pages/Home/Home"));
const ProductListings = lazy(() => import("./pages/ProductListings/ProductListings"));
const ProductDetails  = lazy(() => import("./pages/ProductDetails/ProductDetails"));
const Cart            = lazy(() => import("./pages/Cart/Cart"));
const Wishlist        = lazy(() => import("./pages/Wishlist/Wishlist"));
const Login           = lazy(() => import("./pages/Auth/Login"));
const Signup          = lazy(() => import("./pages/Auth/Signup"));
const Checkout        = lazy(() => import("./pages/Checkout/Checkout"));

/**
 * PageLoader — shown by Suspense while a lazy page chunk is downloading.
 * Matches the spinner style used across the app.
 */
function PageLoader() {
  return (
    <div className="loading-state" style={{ minHeight: "60vh" }}>
      <div className="spinner"></div>
      <p>Loading page...</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>

          <Header />

          {/*
            Suspense catches lazy-loading fallbacks.
            ErrorBoundary (per-route) catches runtime JS errors.
            They serve different purposes and complement each other.
          */}
          <Suspense fallback={<PageLoader />}>
            <Routes>

              <Route path="/" element={<Home />} />

              {/* Product Listings — wrapped in its own ErrorBoundary */}
              <Route
                path="/listings"
                element={
                  <ErrorBoundary context="Product Listings">
                    <ProductListings />
                  </ErrorBoundary>
                }
              />

              {/* Product Details — wrapped in its own ErrorBoundary */}
              <Route
                path="/details/:id"
                element={
                  <ErrorBoundary context="Product Details">
                    <ProductDetails />
                  </ErrorBoundary>
                }
              />

              <Route path="/wishlist" element={<Wishlist />} />

              {/* Cart — protected + wrapped in its own ErrorBoundary */}
              <Route
                path="/cart"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary context="Cart">
                      <Cart />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />

              <Route path="/login"  element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                }
              />

            </Routes>
          </Suspense>

          <Footer />

        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;