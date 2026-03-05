require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const testRoutes = require('./routes/test');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.json({ success: true, message: 'HRMS API is running.' });
});

app.use('/api/auth', authRoutes);
app.use('/api/test', testRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});
app.use(errorHandler);

const startServer = async () => {
  const skipDb = process.env.START_WITHOUT_DB === 'true';

  try {
    if (!skipDb) {
      await sequelize.authenticate();
      console.log('Database connection established.');
      await sequelize.sync({ alter: true });
      console.log('Models synced with database.');
    } else {
      console.warn('Starting without database (START_WITHOUT_DB=true). Auth and DB routes will fail.');
    }

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    const code = error.code || error.original?.code;
    if (code === 'ECONNREFUSED') {
      console.error('\n--- PostgreSQL connection refused ---');
      console.error('1. Is PostgreSQL running? (local) or check DATABASE_URL (Supabase/Neon).');
      console.error('2. To run without DB, set START_WITHOUT_DB=true in .env\n');
    } else if (code === 'ENOTFOUND') {
      console.error('\n--- Database host not found (ENOTFOUND) ---');
      console.error('1. Supabase: open https://supabase.com/dashboard and check if the project is paused – restore it.');
      console.error('2. Check internet connection and that DATABASE_URL host in .env is correct.');
      console.error('3. To run without DB, set START_WITHOUT_DB=true in .env\n');
    }
    console.error('Error:', error.message);
    process.exit(1);
  }
};

startServer();
