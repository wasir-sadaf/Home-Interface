const BASE_URL = `${import.meta.env.VITE_API_URI}/api`;

export const getSensors = async () => {
  const res = await fetch(`${BASE_URL}/sensors`);
  return res.json();
};

export const getAppliances = async () => {
  const res = await fetch(`${BASE_URL}/appliances`);
  return res.json();
};

export const toggleAppliance = async (device) => {
  const res = await fetch(`${BASE_URL}/appliances/${device}/toggle`, {
    method: "POST",
  });
  return res.json();
};

// --------------------
// Alarm API
// --------------------

export const getAlarmStatus = async () => {
  const res = await fetch(`${BASE_URL}/alarm/status`);
  return res.json();
};

export const alarmOn = async () => {
  const res = await fetch(`${BASE_URL}/alarm/on`, { method: "POST" });
  return res.json();
};

export const alarmOff = async () => {
  const res = await fetch(`${BASE_URL}/alarm/off`, { method: "POST" });
  return res.json();
};
