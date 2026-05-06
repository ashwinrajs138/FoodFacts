import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem } from '../store/savedSlice'

import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

function SavedPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const savedItems = useSelector(state => state.saved.items)

  if (savedItems.length === 0) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom fontWeight={800}>
          Saved Items
        </Typography>
        <Box sx={{ mt: 4, p: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
          <Typography variant="h1" sx={{ mb: 2 }}>📋</Typography>
          <Typography color="text.secondary">
            You haven't saved anything yet. Search for a food and save it from the detail page.
          </Typography>
        </Box>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={800}>
        Saved Items ({savedItems.length})
      </Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {savedItems.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              {product.image_small_url && (
                <CardMedia
                  component="img"
                  height="140"
                  image={product.image_small_url}
                  alt={product.product_name}
                  sx={{ objectFit: 'contain', p: 1 }}
                />
              )}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {product.product_name || 'Unknown Product'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {product.brands || 'Unknown Brand'}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                <Button size="small" onClick={() => navigate(`/product/${product.id}`, { state: { product } })}>
                  View Details
                </Button>
                <Button size="small" color="error" onClick={() => dispatch(removeItem(product.id))}>
                  Remove
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default SavedPage
