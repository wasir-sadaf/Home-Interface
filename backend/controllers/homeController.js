// --------------------
// In-memory store
// --------------------
let latestSensorData = {
  temperature: null,
  humidity: null,
  gas: null
};

const appliances = {
  light: false,
  fan: true,
};

let alarmEnabled = false; // 👈 Alarm system ON/OFF state

// --------------------
// Sensors
// --------------------

// Frontend reads this
const getSensors = (req, res) => {
  res.json(latestSensorData);
};

// Python sends sensor data here
const updateSensors = (req, res) => {
  const { temperature, humidity, gas } = req.body;

  if (temperature !== undefined) latestSensorData.temperature = temperature;
  if (humidity !== undefined) latestSensorData.humidity = humidity;
  if (gas !== undefined) latestSensorData.gas = gas;

  res.json({
    status: "updated",
    data: latestSensorData
  });
};

// --------------------
// Appliances
// --------------------

const getAppliances = (req, res) => {
  res.json(appliances);
};

const toggleAppliance = (req, res) => {
  const { device } = req.params;

  if (appliances.hasOwnProperty(device)) {
    appliances[device] = !appliances[device];
    res.json({ [device]: appliances[device] });
  } else {
    res.status(404).json({ error: "Appliance not found" });
  }
};

// --------------------
// Alarm system (NEW)
// --------------------

const alarmOn = (req, res) => {
  alarmEnabled = true;
  res.json({ alarm: "ON" });
};

const alarmOff = (req, res) => {
  alarmEnabled = false;
  res.json({ alarm: "OFF" });
};

const getAlarmStatus = (req, res) => {
  res.json({ enabled: alarmEnabled });
};

// --------------------
// Export everything
// --------------------

module.exports = {
  // sensors
  getSensors,
  updateSensors,

  // appliances
  getAppliances,
  toggleAppliance,

  // alarm
  alarmOn,
  alarmOff,
  getAlarmStatus
};
