import { Flex, Menu, Divider, type MenuProps } from "antd";
import { useVehicleActions } from "./useVehicleActions";
import type { Vehicle, VehicleStatus } from "@/entities/vehicle";
import { useMemo, useState } from "react";
import { VehicleMenuItem } from "./VehicleMenuItem";
import { VehicleMenuControls } from "./VehicleMenuControls";
import styles from "./VehicleMenu.module.scss";

interface VehicleMenuProps {
  vehicles: Vehicle[];
}

export const VehicleMenu = ({ vehicles }: VehicleMenuProps) => {
  const { toggleStatus } = useVehicleActions();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<VehicleStatus | "all">("all");

  // Вычисляем статистику
  const stats = useMemo(() => {
    const online = vehicles.filter((v) => v.status === "online").length;
    const offline = vehicles.filter((v) => v.status === "offline").length;
    return { all: vehicles.length, online, offline };
  }, [vehicles]);

  // Фильтруем
  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((v) => v.name.toLowerCase().includes(search.toLowerCase()))
      .filter((v) => status === "all" || v.status === status);
  }, [vehicles, search, status]);

  // Используем отфильтрованный массив
  const vehicleItems: MenuProps["items"] = useMemo(
    () =>
      filteredVehicles.map((vehicle) => ({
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
    [filteredVehicles, toggleStatus],
  );

  return (
    <Flex vertical gap="small" justify="center" style={{ width: "100%" }}>
      <Divider size="small" />
      <VehicleMenuControls
        search={search}
        status={status}
        stats={stats}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />
      <Divider size="small" />
      <Menu className={styles.menuContainer} items={vehicleItems} mode="vertical" />
    </Flex>
  );
};
