import { Router } from "express";
import { stationController } from "../controllers/stationController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const stationRouter = Router();

stationRouter.get("/", asyncHandler(stationController.list));
stationRouter.get("/summary", asyncHandler(stationController.summary));
stationRouter.get("/:id", asyncHandler(stationController.getById));
stationRouter.post("/", asyncHandler(stationController.create));
stationRouter.put("/:id", asyncHandler(stationController.update));
stationRouter.delete("/:id", asyncHandler(stationController.remove));
