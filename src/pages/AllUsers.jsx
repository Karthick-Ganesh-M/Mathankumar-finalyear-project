import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import "./AllUsers.css";

const AllUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("time", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());

      // ✅ REMOVE DUPLICATES (based on phone)
      const uniqueUsers = [];
      const seenPhones = new Set();

      for (let user of data) {
        if (!seenPhones.has(user.phone)) {
          seenPhones.add(user.phone);
          uniqueUsers.push(user);
        }
      }

      setUsers(uniqueUsers);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="all-users">

      {/* HEADER */}
      <div className="all-header">
        <h2>📄 All Journeys</h2>

        <button 
          className="back-btn"
          onClick={() => window.location.href = "/"}
        >
          ← Back
        </button>
      </div>

      {/* GRID */}
      <div className="grid">

        {users.map((user, index) => (
          <div key={index} className={`grid-card ${user.status}`}>

            <h3>{user.name || "Unknown"}</h3>

            <p>📞 {user.phone || "N/A"}</p>

            <p><b>Status:</b> {user.status}</p>

            <p>📍 From: {user.startLocation || "-"}</p>

            <p>🎯 To: {user.destination || "-"}</p>

            <p>📌 Now: {user.currentLocation || "-"}</p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default AllUsers;