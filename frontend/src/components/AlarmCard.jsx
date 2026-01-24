import React from "react";
import "./AlarmCard.css";

const AlarmCard = ({ enabled, onToggle }) => {
  return (
    <div className="alarm-card">
      <h3>Alarm System</h3>

      <p className={enabled ? "status-on" : "status-off"}>
        Status: {enabled ? "ON" : "OFF"}
      </p>

      <button className={enabled ? "off" : "on"} onClick={onToggle}>
        Turn {enabled ? "OFF" : "ON"}
      </button>
    </div>
  );
};

export default AlarmCard;
