import { Router } from "express";
import { stationRouter } from "./stationRoutes.js";

export const apiRouter = Router();

apiRouter.get("/health", (_request, response) => {
  response.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

apiRouter.use("/stations", stationRouter);
