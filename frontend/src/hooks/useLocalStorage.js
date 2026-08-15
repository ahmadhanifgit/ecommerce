import { useState, useEffect } from "react";

/**
 * useLocalStorage
 *
 * A drop-in replacement for useState that automatically persists the value
 * to localStorage under the given key.
 *
 * Features:
 *  - Reads the stored value on first render (lazy initializer)
 *  - Writes back to localStorage on every state change
 *  - Safe in SSR environments (typeof window guard)
 *  - Handles JSON parse errors gracefully
 *
 * @param {string} key           - The localStorage key to persist under
 * @param {*}      initialValue  - Fallback value if nothing is stored yet
 * @returns {[*, Function]}       [storedValue, setValue] — same API as useState
 *
 * @example
 * const [cartItems, setCartItems] = useLocalStorage("cartItems", []);
 */
function useLocalStorage(key, initialValue) {
  // Lazy initializer: runs only once on mount.
  // Tries to read from localStorage; falls back to initialValue on any error.
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`useLocalStorage: Failed to read key "${key}" from localStorage.`, error);
      return initialValue;
    }
  });

  // Sync to localStorage whenever storedValue or key changes.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`useLocalStorage: Failed to write key "${key}" to localStorage.`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
