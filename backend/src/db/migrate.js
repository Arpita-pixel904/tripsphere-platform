import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { dbPool } from "./pool.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runMigrations() {
  if (!dbPool) {
    console.error("DATABASE_URL is not configured. Please set it in backend/.env");
    process.exit(1);
  }

  const schemaSql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  const seedSql = fs.readFileSync(path.join(__dirname, "seed.sql"), "utf8");

  const client = await dbPool.connect();
  try {
    await client.query("BEGIN");
    await client.query(schemaSql);
    await client.query(seedSql);
    await client.query("COMMIT");
    console.log("TripSphere database schema and seed data applied successfully.");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Migration failed:", err.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await dbPool.end();
  }
}

runMigrations();