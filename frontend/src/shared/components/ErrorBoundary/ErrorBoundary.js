import { Component } from "react";
import "./ErrorBoundary.css";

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

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    const context = this.props.context || "Unknown section";

    console.group(`🔴 ErrorBoundary caught an error in: ${context}`);
    console.error("Error:", error);
    console.error("Error message:", error?.message);
    console.error("Component stack:", errorInfo?.componentStack);
    console.groupEnd();

    this.setState({ errorInfo });
  }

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
      return children;
    }

    const isDev = process.env.NODE_ENV === "development";

    return (
      <div className="error-boundary" role="alert" aria-live="assertive">
        <div className="error-boundary-card">
          <div className="error-boundary-icon" aria-hidden="true">
            ⚠️
          </div>

          <h2 className="error-boundary-title">Something went wrong</h2>

          <p className="error-boundary-description">
            {context
              ? `An unexpected error occurred in the ${context} section.`
              : "An unexpected error occurred in this section."}{" "}
            The rest of the app is still working.
          </p>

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

          {isDev && error && (
            <details className="error-boundary-details">
              <summary>Developer details</summary>
              <div className="error-boundary-stack">
                <p>
                  <strong>Error:</strong> {error.toString()}
                </p>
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
