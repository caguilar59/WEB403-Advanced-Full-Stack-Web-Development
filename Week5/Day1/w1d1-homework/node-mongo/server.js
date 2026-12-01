require('dotenv').config();

const bodyParser = require('body-parser');
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
require('./app/models/inventory.model');
const registerInventoryRoutes = require('./app/routes/inventory.router');

const app = express();
const port = Number(process.env.PORT) || 8080;

app.use(cors());
app.use(bodyParser.json());
registerInventoryRoutes(app);

app.get('/', (_req, res) => {
  res.status(200).json({ message: 'Inventory API is running.', endpoint: '/api/inventories' });
});

async function startServer() {
  if (!process.env.DATABASE) {
    throw new Error('DATABASE is missing. Set it in node-mongo/.env.');
  }

  await mongoose.connect(process.env.DATABASE);
  console.log('MongoDB connection open.');

  app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error(`Unable to start the inventory API: ${error.message}`);
  process.exitCode = 1;
});
