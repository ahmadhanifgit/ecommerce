import { useState, useEffect, useCallback } from "react";

/**
 * useFetch
 *
 * A generic data-fetching hook that manages loading, error, and data states
 * for any GET request. Re-fetches automatically whenever the URL changes.
 *
 * Features:
 *  - Returns { data, loading, error, refetch }
 *  - Uses AbortController to cancel in-flight requests on unmount or url change
 *    (prevents setState-on-unmounted-component warnings)
 *  - Skips fetch entirely if url is null/undefined (useful for conditional fetches)
 *  - `refetch` is a stable callback that manually re-triggers the fetch
 *
 * @param {string|null} url - The URL to fetch from (set to null to skip)
 * @returns {{ data: *, loading: boolean, error: string|null, refetch: Function }}
 *
 * @example
 * const { data: products, loading, error, refetch } = useFetch(API_URL);
 */
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!!url); // Start loading only if url exists
  const [error, setError] = useState(null);
  // A counter we increment to manually trigger a re-fetch without changing the URL
  const [fetchCount, setFetchCount] = useState(0);

  const refetch = useCallback(() => {
    setFetchCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    // Skip fetch if no URL is provided
    if (!url) {
      setLoading(false);
      setData(null);
      setError(null);
      return;
    }

    // Create an AbortController so we can cancel this request if the
    // component unmounts or the URL changes before the response arrives.
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Server returned error status ${response.status}`);
        }

        const json = await response.json();
        setData(json);
      } catch (err) {
        // Ignore AbortError — it's intentional (cleanup, not a real failure)
        if (err.name === "AbortError") return;
        console.error(`useFetch: Failed to fetch "${url}":`, err);
        setError(err.message || "An unexpected error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup: abort any in-flight request when url changes or component unmounts
    return () => {
      controller.abort();
    };
  }, [url, fetchCount]); // re-run when url changes OR refetch() is called

  return { data, loading, error, refetch };
}

export default useFetch;
