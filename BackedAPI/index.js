const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Dummy property listings
let properties = [
  { id: 1, title: "Luxury Villa", price: 1000000 },
  { id: 2, title: "2BHK Apartment", price: 250000 }
];

// GET all properties
app.get('/api/properties', (req, res) => {
  res.json(properties);
});

// POST a new property
app.post('/api/properties', (req, res) => {
  const newProperty = req.body;
  newProperty.id = properties.length + 1;
  properties.push(newProperty);
  res.status(201).json(newProperty);
});

app.listen(PORT, () => {
  console.log(`API Server running at http://localhost:${PORT}`);
});
