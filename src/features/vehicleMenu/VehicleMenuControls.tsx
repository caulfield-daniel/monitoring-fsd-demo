import { Space, Flex } from "antd";
import { VehicleFilter, VehicleSearch } from "@/features/";
import type { VehicleStatus } from "@/entities/vehicle";
import { ToggleAllVehiclesOnMap } from "../toggleVehicleOnMap";

interface VehicleMenuControlsProps {
  search: string;
  status: VehicleStatus | "all";
  stats: {
    all: number;
    online: number;
    offline: number;
  };
  onSearchChange: (search: string) => void;
  onStatusChange: (status: VehicleStatus | "all") => void;
}

export const VehicleMenuControls = ({
  search,
  status,
  stats,
  onSearchChange,
  onStatusChange,
}: VehicleMenuControlsProps) => {
  return (
    <Flex justify="center" vertical gap="small">
      <Space.Compact>
        <VehicleFilter value={status} stats={stats} onChange={onStatusChange} />
        <VehicleSearch value={search} onChange={onSearchChange} />
      </Space.Compact>

      <ToggleAllVehiclesOnMap />
    </Flex>
  );
};
