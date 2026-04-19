import { pool } from "../config/db.js";
import type {
  Station,
  StationFilters,
  StationSummary,
} from "../types/station.js";

interface CountRow {
  count: string;
}

interface SummaryRow {
  total: string;
  operational: string;
  maintenance: string;
  inactive: string;
}

const baseSelect = `
  SELECT
    id,
    station_name AS "stationName",
    address,
    pin_code AS "pinCode",
    connector_type AS "connectorType",
    status,
    image_url AS "imageUrl",
    location_link AS "locationLink",
    created_at AS "createdAt",
    updated_at AS "updatedAt"
  FROM stations
`;

const buildWhereClause = (filters: Pick<StationFilters, "search" | "status">) => {
  const conditions: string[] = [];
  const values: Array<string> = [];

  if (filters.search) {
    values.push(`%${filters.search}%`);
    conditions.push(
      `(station_name ILIKE $${values.length} OR address ILIKE $${values.length})`,
    );
  }

  if (filters.status) {
    values.push(filters.status);
    conditions.push(`status = $${values.length}`);
  }

  return {
    values,
    clause: conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "",
  };
};

export const stationRepository = {
  async findAll(filters: StationFilters) {
    const { clause, values } = buildWhereClause(filters);
    const offset = (filters.page - 1) * filters.limit;

    const dataQuery = `
      ${baseSelect}
      ${clause}
      ORDER BY updated_at DESC
      LIMIT $${values.length + 1}
      OFFSET $${values.length + 2}
    `;

    const countQuery = `
      SELECT COUNT(*)::text AS count
      FROM stations
      ${clause}
    `;

    const [dataResult, countResult] = await Promise.all([
      pool.query<Station>(dataQuery, [...values, filters.limit, offset]),
      pool.query<CountRow>(countQuery, values),
    ]);

    return {
      stations: dataResult.rows,
      total: Number(countResult.rows[0]?.count ?? 0),
    };
  },

  async findById(id: number) {
    const result = await pool.query<Station>(
      `${baseSelect} WHERE id = $1 LIMIT 1`,
      [id],
    );

    return result.rows[0] ?? null;
  },

  async create(station: Omit<Station, "id" | "createdAt" | "updatedAt">) {
    const result = await pool.query<Station>(
      `
        INSERT INTO stations (
          station_name,
          address,
          pin_code,
          connector_type,
          status,
          image_url,
          location_link
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING
          id,
          station_name AS "stationName",
          address,
          pin_code AS "pinCode",
          connector_type AS "connectorType",
          status,
          image_url AS "imageUrl",
          location_link AS "locationLink",
          created_at AS "createdAt",
          updated_at AS "updatedAt"
      `,
      [
        station.stationName,
        station.address,
        station.pinCode,
        station.connectorType,
        station.status,
        station.imageUrl,
        station.locationLink,
      ],
    );

    return result.rows[0];
  },

  async update(id: number, station: Omit<Station, "id" | "createdAt" | "updatedAt">) {
    const result = await pool.query<Station>(
      `
        UPDATE stations
        SET
          station_name = $1,
          address = $2,
          pin_code = $3,
          connector_type = $4,
          status = $5,
          image_url = $6,
          location_link = $7,
          updated_at = NOW()
        WHERE id = $8
        RETURNING
          id,
          station_name AS "stationName",
          address,
          pin_code AS "pinCode",
          connector_type AS "connectorType",
          status,
          image_url AS "imageUrl",
          location_link AS "locationLink",
          created_at AS "createdAt",
          updated_at AS "updatedAt"
      `,
      [
        station.stationName,
        station.address,
        station.pinCode,
        station.connectorType,
        station.status,
        station.imageUrl,
        station.locationLink,
        id,
      ],
    );

    return result.rows[0] ?? null;
  },

  async remove(id: number) {
    const result = await pool.query<{ id: number }>(
      "DELETE FROM stations WHERE id = $1 RETURNING id",
      [id],
    );

    return (result.rowCount ?? 0) > 0;
  },

  async getSummary(): Promise<StationSummary> {
    const [summaryResult, latestUpdateResult] = await Promise.all([
      pool.query<SummaryRow>(`
        SELECT
          (SELECT COUNT(*)::text FROM stations) AS total,
          (SELECT COUNT(*)::text FROM stations WHERE status = 'Operational') AS operational,
          (SELECT COUNT(*)::text FROM stations WHERE status = 'Maintenance') AS maintenance,
          (SELECT COUNT(*)::text FROM stations WHERE status = 'Inactive') AS inactive
      `),
      pool.query<{ updatedAt: string }>(`
        SELECT COALESCE(MAX(updated_at), NOW()) AS "updatedAt"
        FROM stations
      `),
    ]);

    const summary = summaryResult.rows[0];
    const rawUpdatedAt = (latestUpdateResult.rows[0]?.updatedAt as unknown) as Date | string | undefined;
    const lastUpdatedAt =
      rawUpdatedAt instanceof Date
        ? rawUpdatedAt.toISOString()
        : typeof rawUpdatedAt === "string"
          ? new Date(rawUpdatedAt).toISOString()
          : new Date().toISOString();

    return {
      total: Number(summary?.total ?? 0),
      operational: Number(summary?.operational ?? 0),
      maintenance: Number(summary?.maintenance ?? 0),
      inactive: Number(summary?.inactive ?? 0),
      lastUpdatedAt,
    };
  },
};
