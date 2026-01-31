import type { Vehicle } from "@/entities/vehicle";
import { Flex, Divider, Typography } from "antd";
import { VehicleNumberTag } from "@/shared/ui";
import { ToggleVehicleOnMap } from "@/features/toggleVehicleOnMap";

interface VehicleMapMarkerTooltipProps {
  vehicle: Vehicle;
}

export const VehicleMapMarkerTooltip = ({ vehicle }: VehicleMapMarkerTooltipProps) => {
  return (
    <Flex justify="center" vertical>
      <VehicleNumberTag vehicle={vehicle} />
      <Divider size="small" />
      <Typography.Text>
        Статус: {vehicle.status} ({vehicle.detailedStatus.toLowerCase()})
      </Typography.Text>
      <Typography.Text>Скорость: {vehicle.speed}</Typography.Text>
    </Flex>
  );
};
