import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { VehicleMenu } from "@/features";
import { selectVehicles, loadVehicles, mockVehicles } from "@/entities/vehicle";

export const VehiclesPage = () => {
  const dispatch = useDispatch();
  const vehicles = useSelector(selectVehicles);

  // загружаем мок-данные при монтировании
  useEffect(() => {
    dispatch(loadVehicles(mockVehicles));
  }, [dispatch]);

  return (
    <>
      <VehicleMenu vehicles={vehicles} />
    </>
  );
};

export default VehiclesPage;
