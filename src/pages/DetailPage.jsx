import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import { useSelector, useDispatch } from 'react-redux'
import { addItem, removeItem } from '../store/savedSlice'

import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import CircularProgress from '@mui/material/CircularProgress'
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd'
import BookmarkRemoveIcon from '@mui/icons-material/BookmarkRemove'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import NutritionRow from '../components/NutritionRow'

function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  
  const dispatch = useDispatch()
  const savedItems = useSelector(state => state.saved.items)

  const [product, setProduct] = useState(location.state?.product || null)
  const [loading, setLoading] = useState(!product)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (product && product.id === id) {
      return
    }

    let cancelled = false
    const fetchProduct = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${id}.json`
        )
        if (!cancelled) {
          const p = response.data.product
          if (p) {
            setProduct({ ...p, id: p.code || p.id })
          } else {
            setError('Product not found in the database.')
          }
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          setError('Could not load product details.')
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [id, product])

  const isSaved = savedItems.some(p => p.id === product?.id)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch(removeItem(product.id))
    } else {
      dispatch(addItem(product))
    }
  }

  if (loading) {
    return (
      <Container sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    )
  }

  if (error) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography color="error" gutterBottom>{error}</Typography>
        <Button onClick={() => navigate(-1)} startIcon={<ArrowBackIcon />}>
          Back
        </Button>
      </Container>
    )
  }

  if (!product) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography>Product not found.</Typography>
        <Button onClick={() => navigate('/')} startIcon={<ArrowBackIcon />}>
          Back to Search
        </Button>
      </Container>
    )
  }

  const { product_name, brands, image_url, nutriments, ingredients_text } = product

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Back
      </Button>

      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 3 }}>
          {image_url && (
            <Box
              component="img"
              src={image_url}
              alt={product_name}
              sx={{ width: 160, height: 160, objectFit: 'contain' }}
            />
          )}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" gutterBottom>
              {product_name || 'Unknown Product'}
            </Typography>
            <Typography color="text.secondary" gutterBottom>
              {brands || 'Unknown Brand'}
            </Typography>
            <Button
              variant={isSaved ? 'outlined' : 'contained'}
              color={isSaved ? 'error' : 'primary'}
              startIcon={isSaved ? <BookmarkRemoveIcon /> : <BookmarkAddIcon />}
              onClick={handleSaveToggle}
              sx={{ mt: 1 }}
            >
              {isSaved ? 'Remove from Saved' : 'Save to My List'}
            </Button>
          </Box>
        </Box>

        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          Nutrition per 100g
        </Typography>

        <NutritionRow label="Calories" value={nutriments?.['energy-kcal_100g']} unit=" kcal" />
        <NutritionRow label="Protein" value={nutriments?.proteins_100g} unit="g" />
        <NutritionRow label="Carbohydrates" value={nutriments?.carbohydrates_100g} unit="g" />
        <NutritionRow label="Sugars" value={nutriments?.sugars_100g} unit="g" />
        <NutritionRow label="Fat" value={nutriments?.fat_100g} unit="g" />
        <NutritionRow label="Saturated Fat" value={nutriments?.['saturated-fat_100g']} unit="g" />
        <NutritionRow label="Fibre" value={nutriments?.fiber_100g} unit="g" />
        <NutritionRow label="Salt" value={nutriments?.salt_100g} unit="g" />

        {ingredients_text && (
          <>
            <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
              Ingredients
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {ingredients_text}
            </Typography>
          </>
        )}
      </Paper>
    </Container>
  )
}

export default DetailPage