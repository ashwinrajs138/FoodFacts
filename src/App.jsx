import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FoodList from './components/FoodList'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (query) => {
    setLoading(true)
    setSearched(true)

    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`
      const response = await fetch(url)
      const data = await response.json()

      const filtered = data.products.filter(
        (p) => p.product_name && p.product_name.trim() !== ''
      )
      setResults(filtered)
    } catch (error) {
      console.error('Failed to fetch food products:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>🥗 FoodFacts</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <p className="status-message">Loading...</p>}
      {!loading && !searched && (
        <p className="status-message">Search for a food above to see its nutrition info.</p>
      )}
      {!loading && searched && <FoodList products={results} />}
    </div>
  )
}

export default App
