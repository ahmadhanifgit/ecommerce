import { useState, useEffect } from "react";

/**
 * useDebounce
 *
 * Delays propagating a value until the user has stopped changing it for
 * the specified delay period. Ideal for search inputs, resize handlers,
 * or any scenario where you want to avoid rapid-fire side effects.
 *
 * How it works:
 *  - On every render where `value` changes, starts a new timeout
 *  - If `value` changes again before the timeout fires, the previous
 *    timeout is cleared (via the useEffect cleanup)
 *  - Only updates `debouncedValue` after `delay` ms of silence
 *
 * @param {*}      value  - The raw value to debounce (e.g. a search string)
 * @param {number} delay  - Milliseconds to wait before propagating the value
 * @returns {*}            The debounced value (lags behind `value` by `delay`)
 *
 * @example
 * const debouncedQuery = useDebounce(searchQuery, 400);
 * useEffect(() => {
 *   // Only fires 400ms after the user stops typing
 *   navigate(`/listings?q=${debouncedQuery}`);
 * }, [debouncedQuery]);
 */
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timer to update debouncedValue after `delay` ms
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: cancel the previous timer if value changes before it fires
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
