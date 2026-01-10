const BASE_URL = "http://localhost:5000/api";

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
    method: 'POST',
  });
  return res.json();
};
