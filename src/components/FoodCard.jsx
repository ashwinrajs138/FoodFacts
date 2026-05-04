function FoodCard({ product }) {
  const {
    product_name,
    brands,
    nutriments,
    image_small_url,
  } = product

  return (
    <div className="food-card">
      <img
        src={image_small_url || 'https://via.placeholder.com/200x160?text=No+Image'}
        alt={product_name || 'Food product'}
      />
      <h2>{product_name ? product_name : 'Unknown Product'}</h2>
      {brands && <p className="brand">{brands}</p>}
      <div className="nutriments">
        <p>
          <span>Calories</span>
          <span>
            {nutriments?.['energy-kcal_100g'] != null
              ? `${nutriments['energy-kcal_100g']} kcal`
              : 'N/A'}
          </span>
        </p>
        <p>
          <span>Protein</span>
          <span>
            {nutriments?.proteins_100g != null
              ? `${nutriments.proteins_100g} g`
              : 'N/A'}
          </span>
        </p>
        <p>
          <span>Carbs</span>
          <span>
            {nutriments?.carbohydrates_100g != null
              ? `${nutriments.carbohydrates_100g} g`
              : 'N/A'}
          </span>
        </p>
        <p>
          <span>Fat</span>
          <span>
            {nutriments?.fat_100g != null
              ? `${nutriments.fat_100g} g`
              : 'N/A'}
          </span>
        </p>
      </div>
    </div>
  )
}

export default FoodCard
