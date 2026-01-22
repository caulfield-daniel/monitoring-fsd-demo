import { toggleVehicleStatus } from "@/entities/vehicle";
import { useDispatch } from "react-redux";

export const useVehicleActions = () => {
  const dispatch = useDispatch();

  const toggleStatus = (vehicleId: string) => {
    dispatch(toggleVehicleStatus(vehicleId));
  };

  return {
    toggleStatus,
  };
};
