import React, { useEffect, useState } from "react";
import "./MapView.css";

const MapView = ({ user }) => {
  const [mapData, setMapData] = useState(null);

  useEffect(() => {
    if (user) {
      setMapData({
        start: user.startLocation,
        destination: user.destination,
      });
    }
  }, [user]);

  return (
    <div className="map-container">

      <h2>🗺️ Map View</h2>

      {!mapData ? (
        <p>Select a user to view route</p>
      ) : (
        <div className="map-box">
          <p>📍 Start: {mapData.start}</p>
          <p>🎯 Destination: {mapData.destination}</p>

          <div className="fake-map">
            {mapData.start} → {mapData.destination}
          </div>
        </div>
      )}

    </div>
  );
};

export default MapView;