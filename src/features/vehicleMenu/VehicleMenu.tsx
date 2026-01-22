import { Menu, type MenuProps } from "antd";
import { useVehicleActions } from "./useVehicleActions";
import { type Vehicle } from "@/entities/vehicle";
import { useMemo } from "react";
import { VehicleMenuItem } from "./VehicleMenuItem";

interface VehicleMenuProps {
  vehicles: Vehicle[];
}

export const VehicleMenu = ({ vehicles }: VehicleMenuProps) => {
  const { toggleStatus } = useVehicleActions();

  // const activeVehiclesKeys = useMemo(() => vehicles.map((vehicle) => vehicle.id), [vehicles]);

  const vehicleItems: MenuProps["items"] = useMemo(
    () =>
      vehicles.map((vehicle) => ({
        key: vehicle.id,
        label: <VehicleMenuItem vehicle={vehicle} />,
        children: [
          {
            key: `${vehicle.id}-status`,
            label: `make ${vehicle.status === "online" ? "offline" : "online"}`,
            onClick: () => {
              toggleStatus(vehicle.id);
            },
          },
        ],
      })),
    [vehicles, toggleStatus],
  );

  return <Menu style={{ width: "500px" }} items={vehicleItems} mode="vertical" />;
};
