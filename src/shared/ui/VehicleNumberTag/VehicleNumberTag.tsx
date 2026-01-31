import { TagWithTooltip } from "@/shared/ui/";
import { Typography, Badge } from "antd";
import type { Vehicle } from "@/entities/vehicle";

interface VehicleNumberTagProps {
  vehicle: Vehicle;
  style?: React.CSSProperties;
  statusBadge?: boolean | undefined;
}

export const VehicleNumberTag = ({
  vehicle,
  style,
  statusBadge = false,
}: VehicleNumberTagProps) => {
  return statusBadge ? (
    <Badge
      dot
      offset={[0, 8]}
      status={vehicle.status === "online" ? "success" : "error"}
      title={vehicle.status}
    >
      <TagWithTooltip
        variant="filled"
        tooltip={vehicle.number}
        style={{ width: 90, textAlign: "center", ...style }}
      >
        <Typography.Text>{vehicle.number}</Typography.Text>
      </TagWithTooltip>
    </Badge>
  ) : (
    <TagWithTooltip
      variant="filled"
      tooltip={vehicle.number}
      style={{ width: 90, textAlign: "center", ...style }}
    >
      <Typography.Text>{vehicle.number}</Typography.Text>
    </TagWithTooltip>
  );
};
