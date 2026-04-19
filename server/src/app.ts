import cors from "cors";
import express from "express";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFoundHandler } from "./middlewares/notFound.js";
import { apiRouter } from "./routes/index.js";

export const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
  }),
);
app.use(express.json());
app.use(morgan("dev"));

app.use("/api", apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);
