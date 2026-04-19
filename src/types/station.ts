export const stationStatuses = [
  "All",
  "Operational",
  "Maintenance",
  "Inactive",
] as const;

export type StationStatus = (typeof stationStatuses)[number];
export type StationFormStatus = Exclude<StationStatus, "All">;

export interface Station {
  id: number;
  stationName: string;
  address: string;
  pinCode: string;
  connectorType: string;
  status: StationFormStatus;
  imageUrl: string;
  locationLink: string;
  createdAt: string;
  updatedAt: string;
}

export interface StationPayload {
  stationName: string;
  address: string;
  pinCode: string;
  connectorType: string;
  status: StationFormStatus;
  imageUrl: string;
  locationLink: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface StationSummary {
  total: number;
  operational: number;
  maintenance: number;
  inactive: number;
  lastUpdatedAt: string;
}

export interface StationQueryParams {
  page: number;
  limit: number;
  search: string;
  status: StationStatus;
}