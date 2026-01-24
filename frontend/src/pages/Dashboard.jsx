import React, { useState, useEffect } from "react";
import SensorCard from "../components/SensorCard";
import ApplianceToggle from "../components/ApplianceToggle";
import AlarmCard from "../components/AlarmCard";

import {
  getSensors,
  getAppliances,
  toggleAppliance,
  getAlarmStatus,
  alarmOn,
  alarmOff,
} from "../services/api";

import "./Dashboard.css";

const Dashboard = () => {
  // IMPORTANT: default values so buttons always show
  const [sensors, setSensors] = useState({ temperature: 0, humidity: 0 });
  const [appliances, setAppliances] = useState({
    light: false,
    fan: false,
  });
  const [alarmEnabled, setAlarmEnabled] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const sensorData = await getSensors();
        const applianceData = await getAppliances();
        const alarmData = await getAlarmStatus();

        setSensors(sensorData);
        setAppliances(applianceData);
        setAlarmEnabled(alarmData.enabled);
      } catch (err) {
        console.error("Backend not reachable:", err);
      }
    };

    fetchData();

    // 🔁 Live sync every second
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggle = async (device) => {
    const updated = await toggleAppliance(device);
    setAppliances((prev) => ({ ...prev, ...updated }));
  };

  const handleAlarmToggle = async () => {
    if (alarmEnabled) {
      await alarmOff();
      setAlarmEnabled(false);
    } else {
      await alarmOn();
      setAlarmEnabled(true);
    }
  };

  return (
    <div className="dashboard">
      <h1>Smart Home Dashboard</h1>

      <div className="sensors">
        <SensorCard title="Temperature" value={sensors.temperature} unit="°C" />
        <SensorCard title="Humidity" value={sensors.humidity} unit="%" />

        <AlarmCard enabled={alarmEnabled} onToggle={handleAlarmToggle} />
      </div>

      <div className="appliances">
        <h2>Appliances</h2>

        <div className="appliance-buttons">
          {Object.keys(appliances).map((device) => (
            <ApplianceToggle
              key={device}
              device={device}
              state={appliances[device]}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
