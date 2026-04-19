import type { StationStatus } from "../constants/station.js";

export interface Station {
  id: number;
  stationName: string;
  address: string;
  pinCode: string;
  connectorType: string;
  status: StationStatus;
  imageUrl: string;
  locationLink: string;
  createdAt: string;
  updatedAt: string;
}

export interface StationFilters {
  page: number;
  limit: number;
  search: string;
  status?: StationStatus;
}

export interface StationSummary {
  total: number;
  operational: number;
  maintenance: number;
  inactive: number;
  lastUpdatedAt: string;
}
