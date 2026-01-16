const BASE_URL = `${import.meta.env.VITE_API_URI}/api`

export const getSensors = async () => {
  console.log(BASE_URL);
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
