import { configureStore } from "@reduxjs/toolkit";
import vehicleReducer from "@/entities/vehicle/vehicle.slice";
import { toggleVehicleOnMapReducer } from "@/features/toggleVehicleOnMap";

export const store = configureStore({
  reducer: {
    vehicle: vehicleReducer,
    toggleVehicleOnMap: toggleVehicleOnMapReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
