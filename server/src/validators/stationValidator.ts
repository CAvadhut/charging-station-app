import { z } from "zod";
import { STATION_STATUSES } from "../constants/station.js";

const stationStatusSchema = z.enum(STATION_STATUSES);

export const stationPayloadSchema = z.object({
  stationName: z.string().trim().min(1, "Station name is required").max(150),
  address: z.string().trim().min(1, "Address is required").max(300),
  pinCode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Pin code must be exactly 6 digits"),
  connectorType: z
    .string()
    .trim()
    .min(1, "Connector type is required")
    .max(50),
  status: stationStatusSchema,
  imageUrl: z.string().trim().url("Image URL must be valid"),
  locationLink: z.string().trim().url("Location link must be a valid URL"),
});

export const stationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(12).default(6),
  search: z.string().trim().default(""),
  status: z
    .union([stationStatusSchema, z.literal("All"), z.literal("")])
    .optional()
    .transform((value: z.infer<typeof stationStatusSchema> | "All" | "" | undefined) => {
      if (!value || value === "All") {
        return undefined;
      }

      return value;
    }),
});

export const stationIdParamSchema = z.object({
  id: z.coerce.number().int().min(1),
});
