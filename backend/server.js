const express = require('express');
const cors = require('cors');
const homeRoutes = require('./routes/homeRoutes');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', homeRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Smart Home Backend running at http://localhost:${PORT}`);
});
