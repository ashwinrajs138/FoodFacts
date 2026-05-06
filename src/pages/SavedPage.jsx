import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem } from '../store/savedSlice'

function SavedPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const savedItems = useSelector(state => state.saved.items)

  if (savedItems.length === 0) {
    return (
      <div className="page">
        <h2>Saved Items</h2>
        <div className="empty-state">
          <span>📋</span>
          <p>You haven't saved anything yet. Search for a food and save it from the detail page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h2>Saved Items ({savedItems.length})</h2>
      <div className="saved-list">
        {savedItems.map((product) => (
          <div key={product.id} className="saved-item">
            {product.image_small_url && (
              <img src={product.image_small_url} alt={product.product_name} className="saved-item-img" />
            )}
            <div className="saved-item-info">
              <p className="saved-item-name">{product.product_name || 'Unknown Product'}</p>
              {product.brands && <p className="saved-item-brand">{product.brands}</p>}
            </div>
            <div className="saved-item-actions">
              <button
                className="btn-view"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                View Details
              </button>
              <button
                className="btn-remove"
                onClick={() => dispatch(removeItem(product.id))}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SavedPage
