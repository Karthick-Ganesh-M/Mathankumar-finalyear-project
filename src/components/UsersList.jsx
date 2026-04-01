import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import "./UsersList.css";

const UsersList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("time", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());

      // 🔥 Show latest 5 users
      setUsers(data.slice(0, 5));
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="users-section">

      {/* HEADER */}
      <div className="users-header">
        <h2>🚶 Live Users</h2>
      </div>

      {/* SCROLLABLE CARDS */}
      <div className="scroll-container">

        {users.length === 0 && (
          <p className="no-users">No users available</p>
        )}

        {users.map((user, index) => (
          <div
            key={index}
            className={`user-card ${user.status?.toLowerCase()}`}
          >

            <h3>{user.name || "Unknown"}</h3>

            <p>📞 {user.phone || "N/A"}</p>

            <span className={`status-badge ${user.status?.toLowerCase()}`}>
              {user.status || "Unknown"}
            </span>

            <p>📍 {user.startLocation || "-"}</p>

            <p>🎯 {user.destination || "-"}</p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default UsersList;