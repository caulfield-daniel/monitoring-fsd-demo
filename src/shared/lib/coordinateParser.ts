import type { Coordinates, Vehicle } from "@/entities/vehicle";

/**
 * Парсит строку направления (курса) в число
 * @param courseString строка с направлением, например "90 °"
 * @returns число в градусах или undefined если не удалось распарсить
 */
export const parseCourseString = (courseString: string): number | undefined => {
  if (!courseString || courseString === "N/A") {
    return undefined;
  }
  
  // Регулярное выражение для поиска числового значения курса
  const regex = /([\d.]+)\s*°/;
  const match = courseString.match(regex);
  
  if (!match) {
    return undefined;
  }
  
  const direction = parseFloat(match[1]);
  // Нормализуем значение направления в диапазон 0-360
  return ((direction % 360) + 360) % 360;
};

/**
 * Парсит строку координат в формате "45.0472° N 42.0274° E 0.00 м" в объект Coordinates
 * @param coordString строка с координатами
 * @returns объект Coordinates или undefined если не удалось распарсить
 */
export const parseCoordinateString = (coordString: string): Coordinates | undefined => {
  // Регулярное выражение для поиска широты и долготы
  const regex = /([\d.]+)°\s*([NS])\s*([\d.]+)°\s*([EW])\s*(.*)/;
  const match = coordString.match(regex);

  if (!match) {
    return undefined;
  }

  const [, latValue, latDirection, lngValue, lngDirection, altitudeStr] = match;

  let lat = parseFloat(latValue);
  let lng = parseFloat(lngValue);

  // Преобразуем направления в знаки
  if (latDirection === "S") lat = -lat;
  if (lngDirection === "W") lng = -lng;

  // Парсим высоту, если она есть
  const altitudeMatch = altitudeStr.match(/([\d.]+)\s*м/);
  const altitude = altitudeMatch ? parseFloat(altitudeMatch[1]) : undefined;

  return {
    lat,
    lng,
    altitude,
  };
};

/**
 * Конвертирует объект Coordinates в строку для отображения
 */
export const formatCoordinates = (coords: Coordinates): string => {
  const latDir = coords.lat >= 0 ? "N" : "S";
  const lngDir = coords.lng >= 0 ? "E" : "W";

  return `${Math.abs(coords.lat).toFixed(4)}° ${latDir} ${Math.abs(coords.lng).toFixed(4)}° ${lngDir}${coords.altitude !== undefined ? ` ${coords.altitude.toFixed(2)} м` : ""}`;
};

/**
 * Добавляет вычисленные координаты и направление к массиву транспортных средств
 */
export const addComputedData = (vehicles: Vehicle[]): Vehicle[] => {
  return vehicles.map((vehicle) => ({
    ...vehicle,
    computedCoordinates: parseCoordinateString(vehicle.coordinates),
    direction: parseCourseString(vehicle.course),
  }));
};
