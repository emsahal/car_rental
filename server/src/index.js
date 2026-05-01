const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./config/db');

// Require all models to ensure schemas are recognized
require('./models/User');
require('./models/TestDrive');
require('./models/Favourite');
require('./models/Car');
require('./models/Dealer');
require('./models/Inquiry');

const authRoutes = require('./routes/authRoutes');
const testDriveRoutes = require('./routes/testDriveRoutes');
const favouriteRoutes = require('./routes/favouriteRoutes');
const userRoutes = require('./routes/userRoutes');
const dataRoutes = require('./routes/dataRoutes');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Mercedes-Benz experience backend online' });
});

app.use('/api/auth', authRoutes);
app.use('/api/test-drives', testDriveRoutes);
app.use('/api/favourites', favouriteRoutes);
app.use('/api/users', userRoutes);
app.use('/api/data', dataRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  // Sync all models (use force: false in production)
  await sequelize.sync({ alter: true });
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
