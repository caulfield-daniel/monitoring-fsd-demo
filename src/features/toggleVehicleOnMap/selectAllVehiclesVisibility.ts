import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";

export const selectAllVehiclesVisibility = createSelector(
  // Входные селекторы (зависимости)
  [
    // Извлекаем объект видимости из состояния toggleVehicleOnMap
    // Структура: { 'vehicle-1': true, 'vehicle-2': false, ... }
    (state: RootState) => state.toggleVehicleOnMap.visibility,
  ],
  // Функция преобразования - вычисляет итоговое значение
  (visibility) => {
    // Получаем все значения видимости (true/false) в виде массива
    const values = Object.values(visibility);

    // Если нет ни одного ТС (пустой объект), считаем что все скрыты по умолчанию
    // Это предотвращает ложное "скрыто" при отсутствии данных
    if (values.length === 0) return false;

    // Проверяем, все ли ТС видны (все значения = true)
    // Если хотя бы один скрыт (false) - возвращаем false
    return values.every(Boolean);
  },
);
