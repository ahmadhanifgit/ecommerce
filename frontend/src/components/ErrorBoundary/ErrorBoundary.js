import { Component } from "react";
import "../../styles/ErrorBoundary.css";

/**
 * ErrorBoundary
 *
 * A class-based React component that implements the error boundary pattern.
 * Functional components cannot be error boundaries — only class components
 * that implement componentDidCatch and getDerivedStateFromError can catch
 * errors thrown during rendering, in lifecycle methods, and in constructors
 * of the whole child tree.
 *
 * Usage:
 *   <ErrorBoundary context="Product Listings">
 *     <ProductListings />
 *   </ErrorBoundary>
 *
 * Props:
 *   children  — the component subtree to protect
 *   context   — optional human-readable label shown in the fallback UI
 *               (e.g. "Product Listings", "Cart")
 *   onReset   — optional callback fired when the user clicks "Try Again"
 *               (useful for clearing stale state in a parent)
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
    this.handleReset = this.handleReset.bind(this);
  }

  /**
   * getDerivedStateFromError
   *
   * Called during the render phase when a descendant throws.
   * Must return the new state — no side effects here.
   * Setting hasError: true switches the component to its fallback UI.
   */
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  /**
   * componentDidCatch
   *
   * Called after rendering the fallback UI (commit phase).
   * The right place for side effects like logging.
   *
   * @param {Error}           error     - The thrown error object
   * @param {React.ErrorInfo} errorInfo - Object with componentStack string
   */
  componentDidCatch(error, errorInfo) {
    const context = this.props.context || "Unknown section";

    console.group(`🔴 ErrorBoundary caught an error in: ${context}`);
    console.error("Error:", error);
    console.error("Error message:", error?.message);
    console.error("Component stack:", errorInfo?.componentStack);
    console.groupEnd();

    // Store errorInfo in state so we can show the component stack in dev mode
    this.setState({ errorInfo });
  }

  /**
   * handleReset
   *
   * Clears the error state so React re-renders the child tree.
   * Also calls the optional onReset prop if provided by the parent.
   */
  handleReset() {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (typeof this.props.onReset === "function") {
      this.props.onReset();
    }
  }

  render() {
    const { hasError, error, errorInfo } = this.state;
    const { children, context } = this.props;

    if (!hasError) {
      // No error — render children normally, zero overhead
      return children;
    }

    // ── Fallback UI ──────────────────────────────────────────────────────────
    const isDev = process.env.NODE_ENV === "development";

    return (
      <div className="error-boundary" role="alert" aria-live="assertive">
        <div className="error-boundary-card">

          {/* Icon */}
          <div className="error-boundary-icon" aria-hidden="true">
            ⚠️
          </div>

          {/* Heading */}
          <h2 className="error-boundary-title">Something went wrong</h2>

          {/* Contextual description */}
          <p className="error-boundary-description">
            {context
              ? `An unexpected error occurred in the ${context} section.`
              : "An unexpected error occurred in this section."}
            {" "}The rest of the app is still working.
          </p>

          {/* Action buttons */}
          <div className="error-boundary-actions">
            <button
              className="error-boundary-retry-btn"
              onClick={this.handleReset}
            >
              Try Again
            </button>

            <a href="/" className="error-boundary-home-btn">
              Go to Home
            </a>
          </div>

          {/* Developer detail panel — only visible in development builds */}
          {isDev && error && (
            <details className="error-boundary-details">
              <summary>Developer details</summary>
              <div className="error-boundary-stack">
                <p><strong>Error:</strong> {error.toString()}</p>
                {errorInfo?.componentStack && (
                  <pre>{errorInfo.componentStack}</pre>
                )}
              </div>
            </details>
          )}

        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
