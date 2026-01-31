import { CarFilled } from "@ant-design/icons";
import L from "leaflet";
import { renderToString } from "react-dom/server";
import type { Vehicle } from "@/entities/vehicle";
import styles from "./VehicleMapMarker.module.scss";

export const useDirectionalIcon = (vehicle?: Vehicle) => {
  //   const color =
  //     vehicle?.status === "offline" ? "var(--ant-color-warning)" : "var(--ant-color-success)";

  // Создание HTML строки из antd react компонента
  const iconElement = (
    <div
      style={{
        transform: `rotate(${vehicle?.direction}deg)`,
        width: "24px",
        height: "24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "3px solid",
        borderRadius: "50%",
        borderColor:
          vehicle?.status === "online" ? "var(--ant-color-success)" : "var(--ant-color-error)",
        padding: "var(--ant-padding-md)",
        backgroundColor: "rgb(255, 255, 255, 0.5)",
        boxShadow: "var(--ant-box-shadow-secondary)",
      }}
    >
      <CarFilled style={{ fontSize: 24, pointerEvents: "none" }} />
    </div>
  );

  const htmlString = renderToString(iconElement);

  const icon = L.divIcon({
    html: htmlString,
    className: styles.icon,
    iconSize: [24, 24],
    iconAnchor: [12, 12], // центр вращения
  });

  return { icon };
};
