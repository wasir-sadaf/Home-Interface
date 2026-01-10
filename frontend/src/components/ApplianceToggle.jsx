import React from "react";
import "./ApplianceToggle.css";

const ApplianceToggle = ({ device, state, onToggle }) => {
  return (
    <button
      className={state ? "on" : "off"}
      onClick={() => onToggle(device)}
    >
      {device.charAt(0).toUpperCase() + device.slice(1)} {state ? "ON" : "OFF"}
    </button>
  );
};

export default ApplianceToggle;
