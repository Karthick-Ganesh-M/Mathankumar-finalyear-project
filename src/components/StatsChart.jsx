import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import "./StatsChart.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

const StatsChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "journeys"), (snapshot) => {
      const docs = snapshot.docs.map((doc) => doc.data());

      const daysMap = {
        Mon: { day: "Mon", active: 0, alerts: 0 },
        Tue: { day: "Tue", active: 0, alerts: 0 },
        Wed: { day: "Wed", active: 0, alerts: 0 },
        Thu: { day: "Thu", active: 0, alerts: 0 },
        Fri: { day: "Fri", active: 0, alerts: 0 },
        Sat: { day: "Sat", active: 0, alerts: 0 },
        Sun: { day: "Sun", active: 0, alerts: 0 },
      };

      docs.forEach((item) => {
        if (!item.time) return;

        const date = new Date(item.time);
        const day = date.toLocaleDateString("en-US", { weekday: "short" });

        if (!daysMap[day]) return;

        if (item.status === "Active") {
          daysMap[day].active += 1;
        }

        if (item.status === "SOS" || item.status === "Delayed") {
          daysMap[day].alerts += 1;
        }
      });

      setData(Object.values(daysMap));
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="chart-box">
      <h3>📊 Weekly Statistics</h3>

      <LineChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Legend />

        <Line type="monotone" dataKey="alerts" stroke="#ff4c4c" />
        <Line type="monotone" dataKey="active" stroke="#28a745" />
      </LineChart>
    </div>
  );
};

export default StatsChart;