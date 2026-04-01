import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

import UsersList from "../components/UsersList";
import StatsChart from "../components/StatsChart";
import AlertsPanel from "../components/AlertsPanel";
import HistoryTable from "../components/HistoryTable";


import "./Dashboard.css";

const Dashboard = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  const [activeUsers, setActiveUsers] = useState(0);
  const [sosCount, setSosCount] = useState(0);
  const [regions, setRegions] = useState(0);

  const [uptime, setUptime] = useState(98.5);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "journeys"), (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());

      // ✅ Active Users (latest unique users)
      const active = data.filter((d) => d.status === "Active").length;

      // ✅ SOS Alerts
      const sos = data.filter((d) => d.status === "SOS").length;

      // ✅ Regions (based on startLocation)
      const uniqueRegions = new Set();
      data.forEach((d) => {
        if (d.startLocation) {
          uniqueRegions.add(d.startLocation);
        }
      });

      setActiveUsers(active);
      setSosCount(sos);
      setRegions(uniqueRegions.size);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 Fake uptime animation
  useEffect(() => {
    const interval = setInterval(() => {
      setUptime((prev) => {
        let next = prev + (Math.random() * 0.2 - 0.1);
        return Math.max(98, Math.min(100, next));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>🛡️ Rescue Dashboard</h1>
      </div>

      {/* STATS */}
      <div className="stats-cards">

        <div className="stat-card">
          <h2>{activeUsers}</h2>
          <p>Active Users</p>
        </div>

        <div className="stat-card alert">
          <h2>{sosCount}</h2>
          <p>SOS Alerts</p>
        </div>

        <div className="stat-card">
          <h2>{regions}</h2>
          <p>Regions Tracked</p>
        </div>

        <div className="stat-card">
          <h2>{uptime.toFixed(1)}%</h2>
          <p>Uptime</p>
        </div>

      </div>

      {/* LIVE USERS */}
      <UsersList onUserClick={setSelectedUser} />

  

      {/* 🔥 CHART + ALERTS SIDE BY SIDE */}
      <div className="dashboard-bottom">

        <div className="left-panel">
          <StatsChart />
        </div>

        <div className="right-panel">
          <AlertsPanel />
        </div>

      </div>

      {/* HISTORY */}
      <HistoryTable />

    </div>
  );
};

export default Dashboard;