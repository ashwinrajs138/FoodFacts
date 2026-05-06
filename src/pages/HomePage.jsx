import SearchBar from "../components/SearchBar";
import FoodList from "../components/FoodList";
import ErrorMessage from "../components/Errormessage";
import useFoodSearch from "../hooks/useFoodSearch";

export default function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch();

  return (
    <div className="page">
      <h2>Search Nutrition Info</h2>
      <SearchBar onSearch={searchFood} />

      {loading && (
        <p className="status-message loading-pulse">⏳ Searching...</p>
      )}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && results.length > 0 && (
        <FoodList products={results} />
      )}
      {!loading && !error && results.length === 0 && (
        <div className="empty-state">
          <span>🥦</span>
          <p>Search for any food to see its nutrition info.</p>
        </div>
      )}
    </div>
  );
}
