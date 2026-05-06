import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DetailPage() {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // fetch the product by barcode when the component mounts
    // use the endpoint: https://world.openfoodfacts.org/api/v0/product/BARCODE.json
    // set product, handle loading, handle errors
  }, [barcode])

  if (loading) return <p>Loading product details...</p>
  if (error) return <p>{error}</p>
  if (!product) return <p>Product not found.</p>

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-header">
        {/* product image, name, brand */}
      </div>

      <div className="nutrition-table">
        <h3>Nutrition per 100g</h3>
        {/* render a table or list of nutriment values */}
      </div>

      <button onClick={() => {/* save this product */}}>
        Save to My List
      </button>
    </div>
  )
}

export default DetailPage