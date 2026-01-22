import { Flex, Menu, type MenuProps, Tag, Space, Progress, Badge, Typography } from "antd";
import { useVehicleActions } from "./useVehicleActions";
import { type Vehicle } from "@/entities/vehicle";
import { useMemo } from "react";
import { AimOutlined, WifiOutlined, ApartmentOutlined } from "@ant-design/icons";
import { getColorBySignalStrength, getColorBySpeed } from "./vehicleMenuUtils";

interface VehicleMenuItemProps {
  vehicle: Vehicle;
}

const VehicleMenuItem = ({ vehicle }: VehicleMenuItemProps) => {
  const vehicleSpeedNum = Number(vehicle.speed.split(" ")[0]);
  return (
    <Flex gap="small" justify="space-between">
      <Space align="center" style={{ width: "100%" }}>
        <Badge
          dot
          offset={[0, 8]}
          status={vehicle.status === "online" ? "success" : "error"}
          title={vehicle.status}
          
        >
          <Tag variant="filled" title={vehicle.name}>
            <Typography.Text>{vehicle.number}</Typography.Text>
          </Tag>
        </Badge>
      </Space>

      <Space align="center" size="small">
        <Tag
          style={{ width: 40, textAlign: "center" }}
          color={getColorBySpeed(vehicleSpeedNum)}
          variant="solid"
        >
          {vehicleSpeedNum}
        </Tag>
        <Tag variant="filled" icon={<ApartmentOutlined />} />
        <Tag variant="filled" icon={<WifiOutlined />}>
          <Progress
            strokeColor={getColorBySignalStrength(vehicle.signalStrength)}
            size="small"
            percent={vehicle.signalStrength}
            showInfo={false}
            steps={5}
          />
        </Tag>
        <Tag icon={<AimOutlined />} />
      </Space>
    </Flex>
  );
};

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
