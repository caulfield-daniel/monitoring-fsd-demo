import { Button, Tooltip } from "antd";
import { EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { selectVehicleVisibility } from "./selectVehicleVisibility";
import { toggleVehicleOnMap } from "./toggleVehicleOnMap.slice";

interface ToggleVehicleOnMapProps {
  vehicleId: string;
}

export const ToggleVehicleOnMap = ({ vehicleId }: ToggleVehicleOnMapProps) => {
  const dispatch = useDispatch();
  const isVisible = useSelector((state) => selectVehicleVisibility(state, vehicleId));
  const tooltip = isVisible ? "Показать на карте" : "Скрыть с карты";

  return (
    <Tooltip title={tooltip} mouseEnterDelay={0.5} mouseLeaveDelay={0.01}>
      <Button
        type="text"
        size="small"
        icon={isVisible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
        onClick={() => dispatch(toggleVehicleOnMap(vehicleId))}
      />
    </Tooltip>
  );
};
