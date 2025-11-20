// server.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from public
app.use(express.static(path.join(__dirname, 'public')));

// Example API: returns a simple message (you can extend this)
app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello from the Node.js server!',
    timestamp: new Date().toISOString()
  });
});

// Catch-all to serve index.html for SPA-friendly routing (optional)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
