import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DetailPage({ saved = [], dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const fetchProduct = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )
        if (!cancelled) {
          const p = response.data.product
          if (p) {
            setProduct(p)
          } else {
            setError('Product not found in the database.')
          }
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          if (err.request) {
            setError('Network error. Check your connection and try again.')
          } else {
            setError('Could not load product details.')
          }
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [barcode])

  const isSaved = saved.some((p) => p.code === barcode)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch({ type: 'REMOVE', code: barcode })
    } else {
      dispatch({ type: 'ADD', product })
    }
  }

  if (loading) {
    return (
      <div className="page detail-loading">
        <div className="spinner" />
        <p>Loading product details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page">
        <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
        <div className="error-message"><span>⚠️</span><p>{error}</p></div>
      </div>
    )
  }

  if (!product) return null

  const {
    product_name,
    brands,
    image_url,
    nutriments = {},
    ingredients_text,
    quantity,
    categories,
  } = product

  const nutrientRows = [
    { label: 'Energy', value: nutriments['energy-kcal_100g'], unit: 'kcal' },
    { label: 'Protein', value: nutriments.proteins_100g, unit: 'g' },
    { label: 'Carbohydrates', value: nutriments.carbohydrates_100g, unit: 'g' },
    { label: 'Sugars', value: nutriments.sugars_100g, unit: 'g' },
    { label: 'Fat', value: nutriments.fat_100g, unit: 'g' },
    { label: 'Saturated Fat', value: nutriments['saturated-fat_100g'], unit: 'g' },
    { label: 'Fiber', value: nutriments.fiber_100g, unit: 'g' },
    { label: 'Salt', value: nutriments.salt_100g, unit: 'g' },
    { label: 'Sodium', value: nutriments.sodium_100g, unit: 'g' },
  ].filter((row) => row.value != null)

  return (
    <div className="page detail-page">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-header">
        {image_url && (
          <div className="detail-image-wrap">
            <img src={image_url} alt={product_name} className="detail-image" />
          </div>
        )}
        <div className="detail-info">
          <h2 className="detail-name">{product_name || 'Unknown Product'}</h2>
          {brands && <p className="detail-brand">{brands}</p>}
          {quantity && <p className="detail-meta">📦 {quantity}</p>}
          {categories && (
            <p className="detail-meta detail-categories">
              🏷️ {categories.split(',').slice(0, 3).join(', ')}
            </p>
          )}
          <button
            className={`btn-save ${isSaved ? 'btn-save--saved' : ''}`}
            onClick={handleSaveToggle}
          >
            {isSaved ? '★ Remove from Saved' : '☆ Save to My List'}
          </button>
        </div>
      </div>

      <div className="nutrition-table">
        <h3>Nutrition per 100g</h3>
        <table>
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {nutrientRows.map((row) => (
              <tr key={row.label}>
                <td>{row.label}</td>
                <td>{typeof row.value === 'number' ? row.value.toFixed(1) : row.value} {row.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {ingredients_text && (
        <div className="detail-ingredients">
          <h3>Ingredients</h3>
          <p>{ingredients_text}</p>
        </div>
      )}
    </div>
  )
}

export default DetailPage