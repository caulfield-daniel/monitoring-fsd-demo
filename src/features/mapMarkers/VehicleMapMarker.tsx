import { Marker, Tooltip } from "react-leaflet";
import styles from "./VehicleMapMarker.module.scss";
import { selectVehicleById } from "@/entities/vehicle";
import { useSelector } from "react-redux";
import { type LatLngTuple } from "leaflet";
import { useDirectionalIcon } from "./useDirectionalIcon";
import { VehicleMapMarkerTooltip } from "./VehicleMapMarkerTooltip";
import { selectVehicleVisibility } from "@/features/toggleVehicleOnMap";

interface VehicleMapMarkerProps {
  vehicleId: string;
}

export const VehicleMapMarker = ({ vehicleId }: VehicleMapMarkerProps) => {
  const vehicle = useSelector((state) => selectVehicleById(state, vehicleId));
  const isVisible = useSelector((state) => selectVehicleVisibility(state, vehicleId));

  const { icon } = useDirectionalIcon(vehicle);

  if (!vehicle?.computedCoordinates) {
    return null; // Не отображаем маркер, если нет координат
  }

  const { lat, lng } = vehicle.computedCoordinates;

  const vehiclePosition: LatLngTuple = [lat, lng];

  // TODO: Добавить popup с подробной информацией при клике
  return (
    isVisible && (
      <Marker position={vehiclePosition} icon={icon}>
        <Tooltip direction="top" className={styles.tooltip}>
          <VehicleMapMarkerTooltip vehicle={vehicle} />
        </Tooltip>
      </Marker>
    )
  );
};
