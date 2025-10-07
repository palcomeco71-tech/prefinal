const { Model, DataTypes } = require('sequelize');
const sequelize = require('./database');

class Passenger extends Model {}

Passenger.init({
  passenger_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  full_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  sequelize,
  modelName: 'Passenger',
  tableName: 'passengers',
  timestamps: false
});

module.exports = Passenger;
