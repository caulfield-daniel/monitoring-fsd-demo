import { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { VehicleSearch, VehicleFilter, VehicleMenu } from "@/features";
import { selectVehicles, type VehicleStatus, loadVehicles, mockVehicles } from "@/entities/vehicle";

export const VehiclesPage = () => {
  const dispatch = useDispatch();
  const vehicles = useSelector(selectVehicles);

  // загружаем мок-данные при монтировании
  useEffect(() => {
    dispatch(loadVehicles(mockVehicles));
  }, [dispatch]);

  // единый источник истины
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<VehicleStatus | "all">("all");

  // UI-статистика (НЕ бизнес-логика)
  const stats = {
    all: vehicles.length,
    online: vehicles.filter((v) => v.status === "online").length,
    offline: vehicles.filter((v) => v.status === "offline").length,
  };

  // координация
  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((v) => v.name.toLowerCase().includes(search.toLowerCase()))
      .filter((v) => (status === "all" ? true : v.status === status));
  }, [vehicles, search, status]);

  return (
    <>
      <VehicleSearch value={search} onChange={setSearch} />

      <VehicleFilter value={status} stats={stats} onChange={setStatus} />

      <VehicleMenu vehicles={filteredVehicles} />
    </>
  );
};

export default VehiclesPage;
