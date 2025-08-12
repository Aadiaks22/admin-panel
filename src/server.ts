// src/server.ts
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database';

// Route imports
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import axios from 'axios';
// import productRoutes from './routes/product.routes';
// import orderRoutes from './routes/order.routes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to database
connectDB();

// Middleware
app.use(cors({
  origin: 'http://localhost:4200', // Angular dev server
  credentials: true
}));
app.use(express.json());

app.use(cors()); // Allow all origins or configure as needed

// Proxy route
app.get('/api/solar-dashboard', async (req, res) => {
  try {
    const response = await axios.get('http://eastmanone.com/Noc_portal_api/GetCountableRecords.php', {
      headers: {
        Authorization: 'Bearer mySuperSecretToken123!@#',
      },
    });

    res.json(response.data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      // Axios error with response
      if (error.response) {
        console.error('API Error:', {
          status: error.response.status,
          data: error.response.data,
        });
        res.status(error.response.status).json(error.response.data);
      } else {
        // Axios error without response (e.g. network failure)
        console.error('Axios Error:', error.message);
        res.status(500).json({ error: error.message });
      }
    } else if (error instanceof Error) {
      // Non-Axios error
      console.error('General Error:', error.message);
      res.status(500).json({ error: error.message });
    } else {
      // Unknown error type
      console.error('Unknown error occurred');
      res.status(500).json({ error: 'An unknown error occurred' });
    }
  }
});


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
// app.use('/api/products', productRoutes);
// app.use('/api/orders', orderRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});