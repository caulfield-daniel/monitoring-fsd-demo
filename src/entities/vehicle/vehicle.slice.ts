import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Vehicle } from "./vehicle.types";
import { mockVehicles } from "./vehicle.mocks";
import { addComputedData } from "@/shared/lib/coordinateParser";

// Начальное состояние — тестовые данные
const initialState: Vehicle[] = mockVehicles;

/**
 * Слайс Redux для управления состоянием транспорта
 *
 * Содержит:
 * - имя слайса: "vehicle"
 * - начальное состояние
 * - редьюсеры: toggleVehicleStatus, resetVehicles
 *
 * Автоматически генерирует экшены и action creators.
 */
const vehicleSlice = createSlice({
  name: "vehicle", // используется в action.type (например, "vehicle/toggleVehicleStatus")
  initialState, // начальные данные
  reducers: {
    /**
     * Загружает транспорт (например, из API)
     * @param action.payload - массив транспортных средств
     */
    loadVehicles(_state, action: PayloadAction<Vehicle[]>) {
      return addComputedData([...action.payload]);
    },
    /**
     * Переключает статус транспорта по ID
     *
     * @param action.payload - id транспорта (string)
     */
    toggleVehicleStatus(state, action: PayloadAction<string>) {
      const vehicle = state.find((v) => v.id === action.payload);
      if (vehicle) {
        vehicle.status = vehicle.status === "online" ? "offline" : "online";
      }
    },

    /**
     * Сбрасывает состояние к начальному (для демо/тестов)
     */
    resetVehicles(_state) {
      return [...initialState];
    },
  },
});

// Экспортируем экшены — чтобы диспатчить из компонентов
export const { loadVehicles, toggleVehicleStatus, resetVehicles } = vehicleSlice.actions;

// Экспортируем редьюсер — чтобы добавить в store
export default vehicleSlice.reducer;
