const app = require('./app');
const { sequelize, connectDB } = require('./config/db');

// Import models
const User = require('./models/userModel');
const Donation = require('./models/donationModel');
const Beneficiary = require('./models/beneficiaryModel');
const Event = require('./models/eventModel');

// Define relationships
User.hasMany(Donation, { foreignKey: 'userId' });
Donation.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Beneficiary, { foreignKey: 'userId' });
Beneficiary.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Event, { foreignKey: 'userId' });
Event.belongsTo(User, { foreignKey: 'userId' });

const PORT = process.env.PORT || 5000;

connectDB();

sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ All tables synced successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Database sync failed:', error.message);
  });
