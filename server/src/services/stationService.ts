import { z } from "zod";
import type { StationFilters } from "../types/station.js";
import { ApiError } from "../utils/ApiError.js";
import { stationRepository } from "../repositories/stationRepository.js";
import { stationPayloadSchema } from "../validators/stationValidator.js";

type StationPayload = z.infer<typeof stationPayloadSchema>;

export const stationService = {
  async getStations(filters: StationFilters) {
    const { stations, total } = await stationRepository.findAll(filters);

    return {
      data: stations,
      pagination: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit) || 1,
      },
    };
  },

  async getStationById(id: number) {
    const station = await stationRepository.findById(id);

    if (!station) {
      throw new ApiError(404, "Station not found");
    }

    return station;
  },

  async createStation(payload: StationPayload) {
    return stationRepository.create(payload);
  },

  async updateStation(id: number, payload: StationPayload) {
    const updatedStation = await stationRepository.update(id, payload);

    if (!updatedStation) {
      throw new ApiError(404, "Station not found");
    }

    return updatedStation;
  },

  async deleteStation(id: number) {
    const removed = await stationRepository.remove(id);

    if (!removed) {
      throw new ApiError(404, "Station not found");
    }
  },

  async getSummary() {
    return stationRepository.getSummary();
  },
};
