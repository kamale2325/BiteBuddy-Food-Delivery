
import express from 'express';
import cors from 'cors';
import { MOCK_RESTAURANTS } from '../src/data/mockData';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Test backend connection
app.get('/api/health', (req, res) => {
  res.json({ message: 'BiteBuddy backend is running!' });
});

// Get all restaurants
app.get('/api/restaurants', (req, res) => {
  res.json(MOCK_RESTAURANTS);
});

// Get one restaurant by ID
app.get('/api/restaurants/:id', (req, res) => {
  const restaurant = MOCK_RESTAURANTS.find(
    r => r.id === req.params.id
  );

  if (!restaurant) {
    return res.status(404).json({
      message: 'Restaurant not found'
    });
  }

  res.json(restaurant);
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
