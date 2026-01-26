import { Button } from "antd";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectAllVehiclesVisibility } from "./selectAllVehiclesVisibility";
import { toggleAllVehiclesOnMap } from "./toggleVehicleOnMap.slice";

export const ToggleAllVehiclesOnMap = () => {
  const dispatch = useDispatch();
  const allVisible = useSelector(selectAllVehiclesVisibility);
  const text = allVisible ? "Отобразить все" : "Скрыть все";

  return (
    <Button
      onClick={() => dispatch(toggleAllVehiclesOnMap())}
      type="dashed"
      icon={allVisible ? <EyeInvisibleFilled /> : <EyeFilled />}
    >
      {text}
    </Button>
  );
};
