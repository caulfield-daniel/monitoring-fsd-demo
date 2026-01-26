import { Input } from "antd";

interface VehicleSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const VehicleSearch = ({ value, onChange }: VehicleSearchProps) => {
  return (
    <Input.Search
      placeholder="Search vehicle"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      allowClear
      // style={{ width: 240 }}
    />
  );
};
