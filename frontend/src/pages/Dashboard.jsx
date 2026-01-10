import React, { useState, useEffect } from "react";
import SensorCard from "../components/SensorCard";
import ApplianceToggle from "../components/ApplianceToggle";
import { getSensors, getAppliances, toggleAppliance } from "../services/api";
import "./Dashboard.css";

const Dashboard = () => {
  const [sensors, setSensors] = useState({ temperature: 0, humidity: 0 });
  const [appliances, setAppliances] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const sensorData = await getSensors();
      const applianceData = await getAppliances();
      setSensors(sensorData);
      setAppliances(applianceData);
    };
    fetchData();
  }, []);

  const handleToggle = async (device) => {
    const newState = !appliances[device];
    const updated = await toggleAppliance(device, newState);
    setAppliances((prev) => ({ ...prev, ...updated }));
  };

  return (
    <div className="dashboard">
      <h1>Smart Home Dashboard</h1>

      <div className="sensors">
        <SensorCard title="Temperature" value={sensors.temperature} unit="°C" />
        <SensorCard title="Humidity" value={sensors.humidity} unit="%" />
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
