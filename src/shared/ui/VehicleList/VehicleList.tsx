// import { Menu, Space } from "antd";
// import type { Vehicle } from "@/entities/vehicle";
// import { ToggleVehicleStatus } from "@/features";
// import type { MenuProps } from "antd";
// import { createVehicleMenuItems } from "./vehicleMenuItems";

// // Интерфейс пропсов для компонента списка транспорта
// interface VehicleListProps {
//   vehicles: Vehicle[];
//   onVehicleClick?: (vehicle: Vehicle) => void;
// }

// export const VehicleList = ({ vehicles, onVehicleClick }: VehicleListProps) => {
//   const vehicleItems: MenuProps["items"] = vehicles.map((vehicle) => ({
//     key: vehicle.id,
//     label: <span onClick={() => onVehicleClick?.(vehicle)}>{vehicle.name}</span>,
//     children: createVehicleMenuItems(vehicle.id),
//   }));

//   return <Menu items={vehicleItems} mode="vertical" />;
// };