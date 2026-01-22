import { Select } from "antd";
import { type VehicleStatus } from "@/entities/vehicle";

const { Option } = Select;

interface VehicleFilterProps {
  value: VehicleStatus | "all";
  stats: {
    all: number;
    online: number;
    offline: number;
  };
  onChange: (status: VehicleStatus | "all") => void;
}

export const VehicleFilter = ({
  value,
  stats,
  onChange,
}: VehicleFilterProps) => {
  return (
    <Select
      value={value}
      onChange={onChange}
      style={{ width: 200 }}
    >
      <Option value="all">all ({stats.all})</Option>
      <Option value="online">online ({stats.online})</Option>
      <Option value="offline">offline ({stats.offline})</Option>
    </Select>
  );
};
