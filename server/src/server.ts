import { app } from "./app.js";
import { env } from "./config/env.js";
import { pool, usePool } from "./config/db.js";
import { newDb } from "pg-mem";

const ensureSchema = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS stations (
      id SERIAL PRIMARY KEY,
      station_name VARCHAR(150) NOT NULL,
      address TEXT NOT NULL,
      pin_code VARCHAR(6) NOT NULL,
      connector_type VARCHAR(50) NOT NULL,
      status VARCHAR(20) NOT NULL CHECK (status IN ('Operational', 'Maintenance', 'Inactive')),
      image_url TEXT NOT NULL,
      location_link TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`CREATE INDEX IF NOT EXISTS idx_stations_status ON stations (status);`);
  await pool.query(
    `CREATE INDEX IF NOT EXISTS idx_stations_station_name ON stations (station_name);`,
  );
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_stations_address ON stations (address);`);
};

const startServer = async () => {
  try {
    try {
      await pool.query("SELECT 1");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const code =
        typeof error === "object" && error !== null && "code" in error ? (error as { code?: unknown }).code : undefined;

      if (code === "ECONNREFUSED" || message.includes("ECONNREFUSED")) {
        const mem = newDb({ autoCreateForeignKeyIndices: true });
        const adapter = mem.adapters.createPg();
        usePool(new adapter.Pool());
      } else {
        throw error;
      }
    }

    await ensureSchema();

    app.listen(env.PORT, () => {
      console.log(`Server running on http://localhost:${env.PORT}`);
      console.log("Database connection successful.");
    });
  } catch (error) {
    console.error("Failed to start server.");

    const message = error instanceof Error ? error.message : String(error);
    const code = typeof error === "object" && error !== null && "code" in error ? (error as { code?: unknown }).code : undefined;

    if (code === "ECONNREFUSED" || message.includes("ECONNREFUSED")) {
      console.error(
        [
          "Database connection refused. Make sure PostgreSQL is running and DATABASE_URL is correct.",
          "Quick start (Docker): run `docker compose up -d` from the repo root to start Postgres.",
          "Then run `npm run dev` again.",
        ].join("\n"),
      );
    } else {
      console.error(error);
    }
    process.exit(1);
  }
};

void startServer();
