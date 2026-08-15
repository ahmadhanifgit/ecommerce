import { lazy, Suspense } from "react";
import Header from "./shared/components/Header/Header";
import Footer from "./shared/components/Footer/Footer";
import ErrorBoundary from "./shared/components/ErrorBoundary/ErrorBoundary";

import CartProvider from "./features/cart/CartContext";
import WishlistProvider from "./features/wishlist/WishlistContext";
import AuthProvider from "./features/auth/AuthContext";
import ProtectedRoute from "./shared/components/ProtectedRoute/ProtectedRoute";

import { Routes, Route } from "react-router-dom";

const Home            = lazy(() => import("./shared/components/Home/Home"));
const ProductListings = lazy(() => import("./features/products/ProductListings"));
const ProductDetails  = lazy(() => import("./features/products/ProductDetails"));
const Cart            = lazy(() => import("./features/cart/Cart"));
const Wishlist        = lazy(() => import("./features/wishlist/Wishlist"));
const Login           = lazy(() => import("./features/auth/Login"));
const Signup          = lazy(() => import("./features/auth/Signup"));
const Checkout        = lazy(() => import("./features/checkout/Checkout"));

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

          <Suspense fallback={<PageLoader />}>
            <Routes>

              <Route path="/" element={<Home />} />

              <Route
                path="/listings"
                element={
                  <ErrorBoundary context="Product Listings">
                    <ProductListings />
                  </ErrorBoundary>
                }
              />

              <Route
                path="/details/:id"
                element={
                  <ErrorBoundary context="Product Details">
                    <ProductDetails />
                  </ErrorBoundary>
                }
              />

              <Route path="/wishlist" element={<Wishlist />} />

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