const express = require('express');
const cors = require('cors');
const homeRoutes = require('./routes/homeRoutes');
const os = require('os');

const { CLIENT_RENEG_LIMIT } = require('tls');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());



// Routes
app.use('/api', homeRoutes);


function getLocalIP() {
  const interfaces = os.networkInterfaces();

  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "localhost";
}

const ip = getLocalIP();

// Start server
app.listen(PORT,'0.0.0.0', () => {
  console.log(`Smart Home Backend running at http://localhost:${PORT}`);
  console.log(`Network ${ip}:${PORT}`);
});
