import { useSelector, useDispatch } from 'react-redux'
import { addItem, removeItem } from '../store/savedSlice'

function DetailPage() {
  const dispatch = useDispatch()
  const savedItems = useSelector(state => state.saved.items)

  const location = useLocation()
  const navigate = useNavigate()
  const product = location.state?.product

  const isSaved = savedItems.some(p => p.id === product?.id)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch(removeItem(product.id))
    } else {
      dispatch(addItem(product))
    }
  }

  // ... rest of the component unchanged
}