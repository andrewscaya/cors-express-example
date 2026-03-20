const express = require('express');
const app = express();

// Enable CORS for a specific origin
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'https://app.example.com');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

app.get('/data', (req, res) => {
  res.json({ 
      message: 'This is CORS-enabled for https://app.example.com',
      headers: req.headers
  });
});

app.listen(80, () => console.log('Server running on port 80'));
