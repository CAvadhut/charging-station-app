export const STATION_STATUSES = [
  "Operational",
  "Maintenance",
  "Inactive",
] as const;

export type StationStatus = (typeof STATION_STATUSES)[number];
