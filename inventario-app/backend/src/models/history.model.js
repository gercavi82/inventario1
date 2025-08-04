const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');
const User = require('./userl');
const Product = require('./product.model');

const History = sequelize.define('History', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  type: { type: DataTypes.ENUM('in','out'), allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false }
});

// Relaciones
User.hasMany(History);
History.belongsTo(User);
Product.hasMany(History);
History.belongsTo(Product);

module.exports = History;
