const { Sequelize } = require('sequelize');
require('dotenv').config();

// All data is stored in PostgreSQL (Supabase). No localStorage – backend uses DB only.
// Prefer pooler URL if set (Session pooler often resolves when direct connection has ENOTFOUND).
const connectionUrl = process.env.DATABASE_POOLER_URL || process.env.DATABASE_URL;
const useConnectionUrl = !!connectionUrl;

const sequelize = useConnectionUrl
  ? new Sequelize(connectionUrl, {
      dialect: 'postgres',
      dialectOptions: {
        ssl:
          process.env.DB_SSL === 'false'
            ? false
            : { require: true, rejectUnauthorized: false },
      },
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
      pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
    })
  : new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
      }
    );

module.exports = sequelize;
