require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Logger (bonus): prints each request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Read JSON sent to the server
app.use(express.json());

// Serve public/index.html at /
app.use(express.static('public'));

app.post('/user', (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).send('Name and email are required');
  }
  res.send(`Hello, ${name}!`);
});

app.get('/user/:id', (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

// Handles errors such as badly written JSON
app.use((err, req, res, next) => {
  res.status(err.status || 500).send('Invalid request');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});