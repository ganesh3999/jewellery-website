const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // serve frontend files

// Default route
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Example API route
app.get('/api/jewels', (req, res) => {
  res.json([
    { id: 1, name: 'Gold Necklace', price: 2999 },
    { id: 2, name: 'Diamond Ring', price: 4999 },
    { id: 3, name: 'Silver Bracelet', price: 1499 }
  ]);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

