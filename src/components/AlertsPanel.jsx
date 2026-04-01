import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import "./AlertsPanel.css";

const AlertsPanel = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "journeys"), orderBy("time", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => doc.data());

      const filtered = data
        .filter(item => item.status === "SOS" || item.status === "Delayed")
        .slice(0, 5);

      setAlerts(filtered);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="alerts-box">
      <h3>🚨 Recent Alerts</h3>

      {alerts.length === 0 && <p>No alerts</p>}

      {alerts.map((alert, index) => (
        <div key={index} className={`alert ${alert.status}`}>

          <p>
            {alert.status === "SOS" ? "🚨" : "⚠️"}{" "}
            <b>{alert.name}</b>
          </p>

          <p>
            {alert.status} near {alert.destination || "Unknown"}
          </p>

          <small>
            {alert.time
              ? new Date(alert.time).toLocaleTimeString()
              : ""}
          </small>

        </div>
      ))}
    </div>
  );
};

export default AlertsPanel;