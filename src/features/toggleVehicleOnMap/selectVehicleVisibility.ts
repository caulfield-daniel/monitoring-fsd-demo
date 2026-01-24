import type { RootState } from "@/app/store";

export const selectVehicleVisibility =
  (vehicleId: string) =>
  (state: RootState): boolean => {
    return state.toggleVehicleOnMap.visibility[vehicleId] ?? true;
  };
