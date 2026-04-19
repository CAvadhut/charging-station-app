import type { Request, Response } from "express";
import { stationService } from "../services/stationService.js";
import {
  stationIdParamSchema,
  stationPayloadSchema,
  stationQuerySchema,
} from "../validators/stationValidator.js";

export const stationController = {
  async list(request: Request, response: Response) {
    const filters = stationQuerySchema.parse(request.query);
    const result = await stationService.getStations(filters);

    response.status(200).json(result);
  },

  async getById(request: Request, response: Response) {
    const { id } = stationIdParamSchema.parse(request.params);
    const station = await stationService.getStationById(id);

    response.status(200).json({ data: station });
  },

  async create(request: Request, response: Response) {
    const payload = stationPayloadSchema.parse(request.body);
    const station = await stationService.createStation(payload);

    response.status(201).json({
      message: "Station created successfully",
      data: station,
    });
  },

  async update(request: Request, response: Response) {
    const { id } = stationIdParamSchema.parse(request.params);
    const payload = stationPayloadSchema.parse(request.body);
    const station = await stationService.updateStation(id, payload);

    response.status(200).json({
      message: "Station updated successfully",
      data: station,
    });
  },

  async remove(request: Request, response: Response) {
    const { id } = stationIdParamSchema.parse(request.params);
    await stationService.deleteStation(id);

    response.status(200).json({
      message: "Station deleted successfully",
    });
  },

  async summary(_request: Request, response: Response) {
    const summary = await stationService.getSummary();

    response.status(200).json({ data: summary });
  },
};
