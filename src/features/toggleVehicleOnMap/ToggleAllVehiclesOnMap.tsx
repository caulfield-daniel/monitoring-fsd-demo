import { Button } from "antd";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectAllVehiclesVisibility } from "./selectAllVehiclesVisibility";
import { hideAllVehiclesOnMap, showAllVehiclesOnMap } from "./toggleVehicleOnMap.slice";

export const ToggleAllVehiclesOnMap = () => {
  const dispatch = useDispatch();
  const allVisible = useSelector(selectAllVehiclesVisibility);
  const text = allVisible ? "Скрыть все" : "Отобразить все";
  const handleClick = () => {
    dispatch(allVisible ? hideAllVehiclesOnMap() : showAllVehiclesOnMap());
  };

  return (
    <Button
      onClick={handleClick}
      type="dashed"
      icon={allVisible ? <EyeInvisibleFilled /> : <EyeFilled />}
    >
      {text}
    </Button>
  );
};
