import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export function createDbPool(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) {
    return null;
  }
  return new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });
}

export const dbPool = createDbPool();

export async function checkDbHealth(pool = dbPool) {
  if (!pool) {
    return { configured: false, ok: false, message: "DATABASE_URL not set (running in-memory mode)" };
  }
  try {
    const result = await pool.query("SELECT NOW() AS now");
    return { configured: true, ok: true, serverTime: result.rows[0].now };
  } catch (err) {
    return { configured: true, ok: false, message: err.message };
  }
}