import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";

export const selectVehicleVisibility = createSelector(
  // Входные селекторы
  [
    (state: RootState) => state.toggleVehicleOnMap.visibility,
    (_state, vehicleId: string) => vehicleId,
  ],
  // Функция-результат
  (visibility, vehicleId) => visibility[vehicleId] ?? true,
);
