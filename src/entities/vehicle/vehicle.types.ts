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
  coordinates: string;

  // Электрика и температура
  voltageOnboard: string;
  voltageBattery: string;
  tempOutside: string;
  tempInside: string;

  // Cпутниковая связь
  satellitesCount: number; // количество спутников (0–32)
  signalStrength: number; // уровень сигнала в процентах (0–100)
}
