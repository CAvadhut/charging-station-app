import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const buildDatabaseUrl = (input: {
  DB_HOST: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
}) => {
  const user = encodeURIComponent(input.DB_USER);
  const password = encodeURIComponent(input.DB_PASSWORD);
  const host = input.DB_HOST;
  const port = input.DB_PORT;
  const db = encodeURIComponent(input.DB_NAME);
  return `postgresql://${user}:${password}@${host}:${port}/${db}`;
};

const envSchema = z.object({
  PORT: z.coerce.number().default(5000),
  CLIENT_URL: z.string().url().default("http://localhost:5173"),
  DB_HOST: z.string().default("localhost"),
  DB_PORT: z.coerce.number().default(5432),
  DB_USER: z.string().default("postgres"),
  DB_PASSWORD: z.string().default("postgres"),
  DB_NAME: z.string().default("charging_station_db"),
  DATABASE_URL: z.string().min(1).optional(),
});

const parsed = envSchema.parse(process.env);

export const env = {
  ...parsed,
  DATABASE_URL:
    parsed.DATABASE_URL ??
    buildDatabaseUrl({
      DB_HOST: parsed.DB_HOST,
      DB_PORT: parsed.DB_PORT,
      DB_USER: parsed.DB_USER,
      DB_PASSWORD: parsed.DB_PASSWORD,
      DB_NAME: parsed.DB_NAME,
    }),
};
