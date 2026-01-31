import type { Vehicle } from "@/entities/vehicle";
import { Flex, Space, Progress } from "antd";
import { AimOutlined, WifiOutlined, ApartmentOutlined } from "@ant-design/icons";
import { getColorBySignalStrength, getColorBySpeed } from "./vehicleMenuUtils";
import { VehicleNumberTag, TagWithTooltip } from "@/shared/ui";
import { ToggleVehicleOnMap } from "@/features/toggleVehicleOnMap";

interface VehicleMenuItemProps {
  vehicle: Vehicle;
}

export const VehicleMenuItem = ({ vehicle }: VehicleMenuItemProps) => {
  const vehicleSpeedNum = Number(vehicle.speed.split(" ")[0]);
  return (
    <Flex gap="small" justify="space-between">
      <Space align="center">
        <ToggleVehicleOnMap vehicleId={vehicle.id} />
        <VehicleNumberTag statusBadge vehicle={vehicle} />
      </Space>

      <Space align="center" size="small">
        <TagWithTooltip
          tooltip={vehicle.speed}
          style={{ width: 40, textAlign: "center" }}
          color={getColorBySpeed(vehicleSpeedNum)}
          variant="solid"
        >
          {vehicleSpeedNum}
        </TagWithTooltip>
        <TagWithTooltip
          tooltip={`Количество спутников: ${vehicle.satellitesCount}`}
          variant="filled"
          icon={<ApartmentOutlined />}
        />
        <TagWithTooltip
          tooltip={`Уровень сигнала: ${vehicle.signalStrength}%`}
          variant="filled"
          icon={<WifiOutlined />}
        >
          <Progress
            strokeColor={getColorBySignalStrength(vehicle.signalStrength)}
            size="small"
            percent={vehicle.signalStrength}
            showInfo={false}
            steps={5}
          />
        </TagWithTooltip>
        <TagWithTooltip tooltip={"Найти на карте"} icon={<AimOutlined />} />
      </Space>
    </Flex>
  );
};
