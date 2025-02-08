import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Circle, Popup, LatLngExpression } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import Papa from "papaparse";

// 🔥 NASA FIRMS API Key & URL (Bounding Box for Patagonia)
const API_KEY = "fb86ec3411fb178c0d1f29210fe361e6";
const API_URL = `https://firms.modaps.eosdis.nasa.gov/api/area/csv/${API_KEY}/VIIRS_SNPP_NRT/-75,-55,-55,-35/7`;

const FirmsMap: React.FC = () => {
  const [fires, setFires] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFireData = async () => {
      try {
        const response = await axios.get(API_URL, { responseType: "blob" });

        // Parse CSV Data using PapaParse
        Papa.parse(response.data, {
          header: true,
          skipEmptyLines: true,
          complete: (result) => {
            console.log("🔥 Raw CSV Data:", result.data); // Debugging Line

            if (result.data.length === 0) {
              setError("No recent fire data available in Patagonia.");
              return;
            }

            // Validate and filter out NaN values
            const validFires = result.data.filter((fire: any) => {
              const lat = parseFloat(fire.latitude);
              const lon = parseFloat(fire.longitude);
              return !isNaN(lat) && !isNaN(lon);
            });

            console.log("✅ Parsed Fire Data:", validFires);
            setFires(validFires);
          },
        });
      } catch (error) {
        console.error("❌ Error fetching fire data:", error);
        setError("Failed to load fire data.");
      }
    };

    fetchFireData();
  }, []);

  return (
    <div className="relative w-full h-[500px] rounded-xl overflow-hidden border border-gray-200 shadow-lg z-0">
      {error ? (
        <p className="text-center text-red-500 py-4">{error}</p>
      ) : (
        <MapContainer
          center={[-39.8, -68.7] as LatLngExpression} // Patagonia Center Coordinates
          zoom={5}
          style={{ height: "100%", width: "100%" }}
        >
          {/* 🌍 OpenStreetMap Tile Layer */}
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {/* 🔥 Fire Markers */}
          {fires.map((fire, index) => {
            const lat = parseFloat(fire.latitude);
            const lon = parseFloat(fire.longitude);

            return (
              <Circle key={index} center={[lat, lon] as LatLngExpression} radius={500} color="red">
                <Popup>
                  <b>🔥 Fire Detected</b> <br />
                  Brightness: {fire.brightness} <br />
                  Date: {fire.acq_date} <br />
                  Confidence: {fire.confidence}%
                </Popup>
              </Circle>
            );
          })}
        </MapContainer>
      )}
    </div>
  );
};

export default FirmsMap;