const History = require('../models/history.model');

exports.getAll = async (req, res, next) => {
  try {
    const records = await History.findAll({ include: ['User','Product'] });
    res.json(records);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { productId, type, quantity } = req.body;
    const entry = await History.create({
      productId,
      type,
      quantity,
      UserId: req.userId
    });
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
};
