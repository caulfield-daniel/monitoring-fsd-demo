import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { type Vehicle } from "@/entities/vehicle";
import { VehicleMapMarker } from "@/features/mapMarkers";
import styles from "./Map.module.scss";

interface MapProps {
  center?: [number, number];
  zoom?: number;
  vehicles?: Vehicle[];
}

export const Map = ({ center = [55.7558, 37.6173], zoom = 10, vehicles }: MapProps) => {
  return (
    <MapContainer className={styles.mapContainer} center={center} zoom={zoom}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        keepBuffer={3}
      />
      {vehicles?.map((vehicle) => (
        <VehicleMapMarker key={vehicle.id} vehicleId={vehicle.id} />
      ))}
    </MapContainer>
  );
};
