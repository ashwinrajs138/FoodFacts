import { useNavigate } from 'react-router-dom'

function FoodCard({ product }) {
  const navigate = useNavigate()
  const { product_name, brands, nutriments, image_small_url, code } = product

  const handleClick = () => {
    navigate(`/product/${code}`)
  }

  return (
    <div className="food-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      {image_small_url ? (
        <img src={image_small_url} alt={product_name} />
      ) : (
        <div className="food-card-no-img">🍽️</div>
      )}
      <h2>{product_name || 'Unknown Product'}</h2>
      {brands && <p className="brand">{brands}</p>}
      <div className="nutriments">
        {nutriments['energy-kcal_100g'] != null && (
          <p><span>Calories</span><span>{Math.round(nutriments['energy-kcal_100g'])} kcal</span></p>
        )}
        {nutriments.proteins_100g != null && (
          <p><span>Protein</span><span>{nutriments.proteins_100g.toFixed(1)}g</span></p>
        )}
        {nutriments.carbohydrates_100g != null && (
          <p><span>Carbs</span><span>{nutriments.carbohydrates_100g.toFixed(1)}g</span></p>
        )}
        {nutriments.fat_100g != null && (
          <p><span>Fat</span><span>{nutriments.fat_100g.toFixed(1)}g</span></p>
        )}
      </div>
    </div>
  )
}

export default FoodCard