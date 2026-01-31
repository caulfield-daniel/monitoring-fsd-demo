export interface Coordinates {
  lat: number;
  lng: number;
  altitude?: number; // высота над уровнем моря
  direction?: number; // направление в градусах
}

export interface ComputedVehicleData {
  coordinates?: Coordinates;
  direction?: number;
}

export type VehicleStatus = "online" | "offline";

export interface Vehicle {
  id: string;
  name: string;
  status: VehicleStatus;

  // Базовые детали
  group: string | null;
  type: string;
  client: string;
  owner: string;
  number: string;
  vin: string | null;
  model: string;
  driver: string | null;
  detailedStatus: string;
  date: string;
  speed: string; // например: "120 км/ч"

  // Топливо и параметры
  tank1: string; // например: "489.6 л"
  tank2: string; // например: "99.4%"

  // Навигация
  course: string;
  mileage: string;
  coordinates: string; // например: "45.0472° N 42.0274° E 0.00 м"

  // Электрика и температура
  voltageOnboard: string;
  voltageBattery: string;
  tempOutside: string;
  tempInside: string;

  // Cпутниковая связь
  satellitesCount: number; // количество спутников (0–32)
  signalStrength: number; // уровень сигнала в процентах (0–100)

  // Добавим вычисляемые данные
  computedCoordinates?: Coordinates;
  direction?: number;  // направление движения в градусах
}
