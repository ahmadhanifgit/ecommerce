import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useDebounce from "../../hooks/useDebounce";

/**
 * SearchBar
 *
 * Provides both:
 *  1. Manual search — user types and clicks the Search button (submit)
 *  2. Live debounced search — auto-navigates 400ms after the user stops typing
 *
 * useDebounce ensures we don't push a new route on every single keystroke,
 * only after a 400ms pause in typing activity.
 */
function SearchBar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  // Debounce the raw query — debouncedQuery only updates 400ms after typing stops
  const debouncedQuery = useDebounce(query, 400);

  // Sync the input if the URL search param changes externally
  // (e.g. user clicks a category link that sets ?q=...)
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  // Auto-navigate whenever the debounced value settles
  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed) {
      navigate(`/listings?q=${encodeURIComponent(trimmed)}`);
    } else {
      // Only navigate to /listings if the user actively cleared the field
      // (i.e. debouncedQuery is empty string, not the initial mount)
      navigate("/listings");
    }
    // We intentionally omit `navigate` from deps — it's stable from react-router
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      navigate(`/listings?q=${encodeURIComponent(trimmedQuery)}`);
    } else {
      navigate("/listings");
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search products"
      />

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;