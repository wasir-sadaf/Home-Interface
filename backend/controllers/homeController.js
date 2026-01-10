const { sensors, appliances } = require('../data/dummyData');

// --- Sensors ---
const getSensors = (req, res) => {
  res.json(sensors);
};

const updateSensors = (req, res) => {
  const { temperature, humidity } = req.body;
  if (temperature !== undefined) sensors.temperature = temperature;
  if (humidity !== undefined) sensors.humidity = humidity;
  res.json(sensors);
};

// --- Appliances ---
const getAppliances = (req, res) => {
  res.json(appliances);
};

const toggleAppliance = (req, res) => {
  const { device } = req.params;
  if (appliances.hasOwnProperty(device)) {
    appliances[device] = !appliances[device];
    res.json({ [device]: appliances[device] });
  } else {
    res.status(404).json({ error: 'Appliance not found' });
  }
};

module.exports = {
  getSensors,
  updateSensors,
  getAppliances,
  toggleAppliance,
};
