import React, { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { GoogleMap, Marker, Polyline, useJsApiLoader } from "@react-google-maps/api";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import delivery from '../assets/delivery.png'

interface PathPoint {
  lat: number;
  lng: number;
  distance?: number;
}

interface Stop {
  lat: number;
  lng: number;
  id: string;
}

interface VehicleMapProps {
  paths: PathPoint[];
  stops: Stop[];
  apiKey: string;
}

// const containerStyle = {
//   width: "100%",
//   height: "400px",
// };


const VehicleMap: React.FC<VehicleMapProps> = ({ paths, stops, apiKey }) => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries: ["geometry"],
  });

  const [progress, setProgress] = useState<PathPoint[]>([]);
  const [distances, setDistances] = useState<number[]>([]);
  const [intervalId, setIntervalId] = useState<any>(null);
  const initialDateRef = useRef<Date>(new Date());
  const velocity = 27; // m/s - adjust as needed

  const iconCar = useMemo(() => {
    if (!isLoaded) return null;
    return {
      url: delivery,
      scaledSize: new google.maps.Size(40, 40),
      anchor: new google.maps.Point(20, 20),
    };
  }, [isLoaded]);

  const calculateDistances = useCallback(() => {
    if (!isLoaded || paths.length === 0) return;

    const dists: number[] = [0];
    for (let i = 1; i < paths.length; i++) {
      const prev = paths[i - 1];
      const curr = paths[i];
      const dist = google.maps.geometry.spherical.computeDistanceBetween(
        new google.maps.LatLng(prev.lat, prev.lng),
        new google.maps.LatLng(curr.lat, curr.lng)
      );
      dists.push(dists[i - 1] + dist);
    }
    setDistances(dists);
  }, [paths, isLoaded]);

  const getDistanceTravelled = useCallback(() => {
    const elapsedSeconds = (new Date().getTime() - initialDateRef.current.getTime()) / 1000;
    return elapsedSeconds * velocity;
  }, [velocity]);

  const [isCompleted, setIsCompleted] = useState(false);
  const moveVehicle = useCallback(() => {
    if (distances.length === 0) return;
  
    const distance = getDistanceTravelled();
    let passedIndex = distances.findIndex((d) => d > distance);
    if (passedIndex === -1) passedIndex = distances.length;
  
    const passed = paths.slice(0, passedIndex);
    const nextPoint = passedIndex < paths.length ? paths[passedIndex] : null;
  
    if (!nextPoint || passedIndex === paths.length) {
      setProgress(paths);
      setIsCompleted(true); // ✅ mark completed
      if (intervalId) {
        clearInterval(intervalId);
        setIntervalId(null);
      }
      return;
    }
  
    const lastPoint = passed.length > 0 ? passed[passed.length - 1] : paths[0];
    const lastDist = passed.length > 0 ? distances[passed.length - 1] : 0;
    const nextDist = distances[passedIndex];
    const totalDist = nextDist - lastDist;
    const percent = totalDist > 0 ? (distance - lastDist) / totalDist : 0;
  
    const position = google.maps.geometry.spherical.interpolate(
      new google.maps.LatLng(lastPoint.lat, lastPoint.lng),
      new google.maps.LatLng(nextPoint.lat, nextPoint.lng),
      percent
    );
  
    setProgress([...passed, { lat: position.lat(), lng: position.lng() }]);
  }, [paths, distances, getDistanceTravelled, intervalId]);

  const startSimulation = useCallback(() => {
    if (intervalId) clearInterval(intervalId);
    setProgress([paths[0] || { lat: 0, lng: 0 }]); // Start at first point
    initialDateRef.current = new Date();
    const id = setInterval(moveVehicle, 1000);
    setIntervalId(id);
  }, [intervalId, paths, moveVehicle]);

  useEffect(() => {
    if (isLoaded && paths.length > 0) {
      calculateDistances();
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isLoaded, paths, calculateDistances, intervalId]);

  if (!isLoaded) return <div>Loading Google Maps...</div>;
  if (paths.length === 0) return <div>No path data available.</div>;

  // Fallback center if paths is empty
  const center = paths[Math.floor(paths.length / 2)] || { lat: 12.98, lng: 77.59 };

  return (
    <Card variant="outlined" style={{ padding: "10px" }}>
  <div style={{ marginBottom: "10px", textAlign: "center" }}>
    <Button variant="contained" onClick={startSimulation}>
      Start Simulation
    </Button>
  </div>

  {/* Responsive map wrapper */}
  <div className="w-full h-[50vh] md:h-[400px] relative">
  <GoogleMap
    mapContainerStyle={{ width: "100%", height: "100%" }}
    center={center}
    zoom={15}
  >
    <Polyline path={paths} options={{ strokeColor: "#0088FF", strokeWeight: 4 }} />
    {stops.map((stop, idx) => (
      <Marker key={idx} position={{ lat: stop.lat, lng: stop.lng }} label={`${idx + 1}`} />
    ))}
    {progress.length > 0 && iconCar && (
      <>
        <Polyline path={progress} options={{ strokeColor: "orange", strokeWeight: 4 }} />
        <Marker icon={iconCar} position={progress[progress.length - 1]} />
      </>
    )}
  </GoogleMap>

  {/* ✅ Overlay message when completed */}
  {isCompleted && (
    <div className="absolute font-lato inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-xl font-bold">
      Delivery Completed 🎉
    </div>
  )}
</div>

</Card>

  );
};

export default VehicleMap;