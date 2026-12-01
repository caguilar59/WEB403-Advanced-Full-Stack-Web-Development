const mongoose = require('mongoose');
const Inventory = require('../models/inventory.model');

const inventoryFields = ['prodname', 'qty', 'price', 'status'];

function inventoryValues(body = {}) {
  return Object.fromEntries(
    inventoryFields
      .filter((field) => Object.hasOwn(body, field))
      .map((field) => [field, body[field]]),
  );
}

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

exports.createInventory = async (req, res) => {
  try {
    const inventory = await Inventory.create(inventoryValues(req.body));
    return res.status(201).json(inventory);
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid inventory data.', error: error.message });
    }
    return res.status(500).json({ message: 'Failed to create inventory.', error: error.message });
  }
};

exports.getInventory = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: 'A valid inventory id is required.' });
  }

  try {
    const inventory = await Inventory.findById(id).select('-__v');
    if (!inventory) {
      return res.status(404).json({ message: `Inventory not found with id ${id}.` });
    }
    return res.status(200).json(inventory);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to retrieve inventory.', error: error.message });
  }
};

exports.inventories = async (_req, res) => {
  try {
    const inventories = await Inventory.find().select('-__v');
    return res.status(200).json(inventories);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to retrieve inventories.', error: error.message });
  }
};

exports.updateInventory = async (req, res) => {
  // The assignment uses PUT /api/inventory and passes _id in the body.
  // Also accept a REST-style id in the URL for easier client use.
  const id = req.params.id || req.body?._id;
  if (!isValidId(id)) {
    return res.status(400).json({ message: 'A valid inventory id is required.' });
  }

  try {
    const inventory = await Inventory.findByIdAndUpdate(id, inventoryValues(req.body), {
      new: true,
      runValidators: true,
    }).select('-__v');
    if (!inventory) {
      return res.status(404).json({ message: `Inventory not found with id ${id}.` });
    }
    return res.status(200).json(inventory);
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid inventory data.', error: error.message });
    }
    return res.status(500).json({ message: 'Failed to update inventory.', error: error.message });
  }
};

exports.deleteInventory = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: 'A valid inventory id is required.' });
  }

  try {
    const inventory = await Inventory.findByIdAndDelete(id);
    if (!inventory) {
      return res.status(404).json({ message: `Inventory not found with id ${id}.` });
    }
    return res.status(200).json({ message: 'Inventory deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete inventory.', error: error.message });
  }
};
