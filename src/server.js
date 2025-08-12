"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/server.ts
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const database_1 = require("./config/database");
// Route imports
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
// import productRoutes from './routes/product.routes';
// import orderRoutes from './routes/order.routes';
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Connect to database
(0, database_1.connectDB)();
// Middleware
app.use((0, cors_1.default)({
    origin: 'http://localhost:4200', // Angular dev server
    credentials: true
}));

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
  } catch (error) {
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

app.use(express_1.default.json());
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', user_routes_1.default);
// app.use('/api/products', productRoutes);
// app.use('/api/orders', orderRoutes);
// Health check
app.get('/api/health', (req, res) => {
    res.json({ message: 'Server is running!' });
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
