import type { Vehicle } from "@/entities/vehicle";
import { Flex, Space, Badge, Progress, Typography } from "antd";
import { AimOutlined, WifiOutlined, ApartmentOutlined } from "@ant-design/icons";
import { getColorBySignalStrength, getColorBySpeed } from "./vehicleMenuUtils";
import { TagWithTooltip } from "@/shared/ui";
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
        <Badge
          dot
          offset={[0, 8]}
          status={vehicle.status === "online" ? "success" : "error"}
          title={vehicle.status}
        >
          <TagWithTooltip variant="filled" tooltip={vehicle.name} style={{width: 90, textAlign: 'center'}}>
            <Typography.Text>{vehicle.number}</Typography.Text>
          </TagWithTooltip>
        </Badge>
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
