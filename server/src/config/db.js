const { Sequelize } = require('sequelize');

const connectionString = "mysql://root:1234@127.0.0.1:3306/mercedes_platform";
if (!connectionString) {
  throw new Error('DATABASE_URL must be defined in environment');
}

const sequelize = new Sequelize(connectionString, {
  dialect: 'mysql',
  logging: false,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('MySQL connected via Sequelize');
  } catch (error) {
    console.error('MySQL connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
