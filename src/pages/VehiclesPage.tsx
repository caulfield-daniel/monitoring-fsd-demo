import { useState, useMemo } from "react";
import { useSelector } from "react-redux";

import { VehicleSearch, VehicleFilter, VehicleMenu } from "@/features";
import { selectVehicles, type VehicleStatus } from "@/entities/vehicle";

export const VehiclesPage = () => {
  const vehicles = useSelector(selectVehicles);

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
