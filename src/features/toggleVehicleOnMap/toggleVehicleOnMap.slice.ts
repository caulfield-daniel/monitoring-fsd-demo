import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { loadVehicles } from "@/entities/vehicle";

interface ToggleVehicleOnMapState {
  visibility: Record<string, boolean>;
}

const initialState: ToggleVehicleOnMapState = {
  visibility: {
    // По умолчанию весь транспорт скрыт
  },
};

const toggleVehicleOnMapSlice = createSlice({
  name: "toggleVehicleOnMap",
  initialState,
  reducers: {
    // Показать транспорт на карте
    showVehicleOnMap: (state, action: PayloadAction<string>) => {
      const vehicleId = action.payload;
      state.visibility[vehicleId] = true;
    },

    // Скрыть транспорт с карты
    hideVehicleOnMap: (state, action: PayloadAction<string>) => {
      const vehicleId = action.payload;
      state.visibility[vehicleId] = false;
    },

    // Переключить видимость
    toggleVehicleOnMap: (state, action: PayloadAction<string>) => {
      const vehicleId = action.payload;
      // Если не было — показываем. Если было — скрываем
      state.visibility[vehicleId] = !state.visibility[vehicleId];
    },

    // Отобразить весь транспорт на карте
    showAllVehiclesOnMap: (state) => {
      Object.keys(state.visibility).forEach((vehicleId) => {
        state.visibility[vehicleId] = true;
      });
    },

    // Скрыть весь транспорт с карты
    hideAllVehiclesOnMap: (state) => {
      Object.keys(state.visibility).forEach((vehicleId) => {
        state.visibility[vehicleId] = false;
      });
    },

    // Переключить видимость всего транспорта
    toggleAllVehiclesOnMap: (state) => {
      Object.keys(state.visibility).forEach((vehicleId) => {
        state.visibility[vehicleId] = !state.visibility[vehicleId];
      });
    },

    // Сбросить состояние
    resetVisibility: () => initialState,
  },

  extraReducers: (builder) => {
    // Добавляем обработку внешнего действия 'loadVehicles'
    // Это позволяет реагировать на событие из другой части приложения

    // Конкретно в данном случае это необходимо, чтобы при загрузке транспорта
    // автоматически инициализировать его видимость на карте
    builder.addCase(loadVehicles, (state, action) => {
      const vehicles = action.payload;
      vehicles.forEach((vehicle) => {
        if (state.visibility[vehicle.id] === undefined) {
          state.visibility[vehicle.id] = false;
        }
      });
    });
  },
});

export const {
  showVehicleOnMap,
  hideVehicleOnMap,
  toggleVehicleOnMap,
  resetVisibility,
  showAllVehiclesOnMap,
  hideAllVehiclesOnMap,
  toggleAllVehiclesOnMap,
} = toggleVehicleOnMapSlice.actions;

export default toggleVehicleOnMapSlice.reducer;
