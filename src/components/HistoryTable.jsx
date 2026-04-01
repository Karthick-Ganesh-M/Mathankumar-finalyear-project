import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import "./HistoryTable.css";

const HistoryTable = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "journeys"), orderBy("time", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());

      setHistory(data.slice(0, 10)); // latest 10
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="history-box">

      <div className="history-header">
        <h3>📜 History</h3>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item, index) => (
            <tr key={index}>

              <td>{item.name}</td>

              <td>
                <span className={`status ${item.status}`}>
                  {item.status}
                </span>
              </td>

              <td>
                {item.time
                  ? new Date(item.time).toLocaleTimeString()
                  : "-"}
              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
};

export default HistoryTable;