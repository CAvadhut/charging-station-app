import { Pool } from "pg";
import { env } from "./env.js";

export let pool: Pool = new Pool({
  connectionString: env.DATABASE_URL,
});

export const usePool = (nextPool: Pool) => {
  pool = nextPool;
};
