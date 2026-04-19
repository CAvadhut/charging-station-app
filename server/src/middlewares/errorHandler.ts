import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { ApiError } from "../utils/ApiError.js";

export const errorHandler = (
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
) => {
  void next;

  if (error instanceof z.ZodError) {
    const zodError = error as z.ZodError;

    response.status(400).json({
      message: "Validation failed",
      errors: zodError.issues.map((issue: z.core.$ZodIssue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  if (error instanceof ApiError) {
    response.status(error.statusCode).json({ message: error.message });
    return;
  }

  console.error(error);

  response.status(500).json({
    message: "Something went wrong on the server",
  });
};
