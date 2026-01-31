import { type RootState } from "@/app/store";
import { createSelector } from "@reduxjs/toolkit";

/**
 * Селектор: получает список всех транспортных средств из Redux-стейта
 *
 * Используется в компонентах, которым нужен доступ к данным о транспорте.
 *
 * Пример:
 *   const vehicles = useSelector(selectVehicles);
 *
 * @param state - полное состояние Redux
 * @returns массив объектов Vehicle
 */
export const selectVehicles = (state: RootState) => state.vehicle;

/**
 * Селектор для получения объекта транспортного средства по его идентификатору
 *
 * @param state - Корневое состояние приложения (RootState)
 * @param vehicleId - Уникальный идентификатор транспортного средства
 * @returns Объект транспортного средства, если найден; иначе — undefined
 *
 */

export const selectVehicleById = createSelector(
  [(state: RootState) => state.vehicle, (_state, id) => id],
  (vehicles, id) => vehicles.find((v) => v.id === id),
);
