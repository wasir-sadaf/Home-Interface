// src/services/api.js

export const getSensors = async () => {
  return { temperature: 27, humidity: 62 };
};

export const getAppliances = async () => {
  return { light: false, fan: true };
};

export const toggleAppliance = async (device, state) => {
  return { [device]: state };
};
