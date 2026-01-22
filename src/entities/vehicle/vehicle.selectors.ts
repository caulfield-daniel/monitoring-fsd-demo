import { type RootState } from "@/app/store";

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
