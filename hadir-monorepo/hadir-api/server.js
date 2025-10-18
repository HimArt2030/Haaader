require('dotenv').config();
const express = require('express');
const { sequelize } = require('./src/models');

// Import routes
const authRoutes = require('./src/api/routes/auth.routes');
const groupRoutes = require('./src/api/routes/group.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.get('/', (req, res) => {
    res.send('Hadir API is running...');
});
app.use('/api/auth', authRoutes);
app.use('/api/groups', groupRoutes);


// Sync database and start server
sequelize.sync({ force: true }) // Use { force: true } in dev to drop and recreate tables
  .then(() => {
    console.log('Database synced successfully.');
    // A function to seed initial data like roles can be called here
    require('./src/models/seed')(); // I will create this seed file next

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to sync database:', err);
  });
