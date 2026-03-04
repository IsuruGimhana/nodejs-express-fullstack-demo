const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

/*
  Serve static frontend files from the "app" folder.

  __dirname  → points to the current folder (server/)
  ".."       → moves one level up to the project root
  "app"      → enters the frontend folder

  This allows Express to send HTML, CSS, JS, and other static files
  directly to the browser when accessing http://localhost:3000
*/
app.use(express.static(path.join(__dirname, '..', 'app')));

// API route example
// When the client requests /api/message,
// the server responds with JSON data
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from the server!' });
});

// Start the server on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});