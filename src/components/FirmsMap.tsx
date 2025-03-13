import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Circle, Popup } from "react-leaflet";
import { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import Papa from "papaparse";

// Define types
interface FireData {
  latitude: string;
  longitude: string;
  brightness: string;
  acq_date: string;
  confidence: string;
}

const FirmsMap: React.FC = () => {
  const [fires, setFires] = useState<FireData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Updated coordinates to cover all of Argentina: West, South, East, North
  const API_KEY = "fb86ec3411fb178c0d1f29210fe361e6";
  const API_URL = `https://firms.modaps.eosdis.nasa.gov/api/area/csv/${API_KEY}/VIIRS_SNPP_NRT/-75,-56,-53,-21/7`;

  useEffect(() => {
    const fetchFireData = async () => {
      try {
        const response = await axios.get(API_URL, { responseType: "blob" });
        Papa.parse<FireData>(response.data, {
          header: true,
          skipEmptyLines: true,
          complete: (result) => {
            if (!Array.isArray(result.data) || result.data.length === 0) {
              setError("No recent fire data available in Argentina.");
              return;
            }

            const validFires = result.data.filter((fire) => {
              const lat = parseFloat(fire.latitude);
              const lon = parseFloat(fire.longitude);
              return !isNaN(lat) && !isNaN(lon);
            });

            setFires(validFires);
          },
          error: (error) => {
            console.error("CSV Parsing Error:", error);
            setError("Error parsing fire data.");
          },
        });
      } catch (error) {
        console.error("Error fetching fire data:", error);
        setError("Failed to load fire data.");
      } finally {
        setLoading(false);
      }
    };

    fetchFireData();
  }, []);

  // Center coordinates for Argentina
  const center: LatLngExpression = [-39.8, -68.7];

  // Calculate circle color based on confidence
  const getCircleColor = (confidence: string): string => {
    const conf = parseInt(confidence);
    if (conf >= 80) return "#FF0000";
    if (conf >= 60) return "#FF4500";
    return "#FFA500";
  };

  // Calculate circle size based on brightness
  const getCircleRadius = (brightness: string): number => {
    const bright = parseFloat(brightness);
    return Math.min(Math.max(bright * 50, 500), 2000);
  };

  return (
    <div className="relative w-full h-96 rounded-xl overflow-hidden border border-gray-200 shadow-lg z-0">
      {loading ? (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75">
          <div className="text-lg">Loading fire data...</div>
        </div>
      ) : error ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-red-500">{error}</p>
        </div>
      ) : (
        <MapContainer
          center={center as [number, number]}
          zoom={5}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {fires.map((fire, index) => {
            const lat = parseFloat(fire.latitude);
            const lon = parseFloat(fire.longitude);
            if (isNaN(lat) || isNaN(lon)) return null;

            const position: LatLngExpression = [lat, lon];
            const color = getCircleColor(fire.confidence);
            const radius = getCircleRadius(fire.brightness);

            return (
              <Circle
                key={index}
                center={position as [number, number]}
                pathOptions={{ 
                  color: "red",
                  fillColor: color,
                  fillOpacity: 0.5
                }}
                radius={500}
              >
                <Popup>
                  <div className="text-sm">
                    <h3 className="font-bold mb-1">Fire Detection</h3>
                    <p>Brightness: {parseFloat(fire.brightness).toFixed(1)}</p>
                    <p>Date: {fire.acq_date}</p>
                    <p>Confidence: {fire.confidence}%</p>
                  </div>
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

