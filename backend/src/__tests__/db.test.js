import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkDbHealth } from "../db/pool.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbDir = path.join(__dirname, "..", "db");

test("schema.sql defines all core TripSphere tables and constraints", () => {
  const schema = fs.readFileSync(path.join(dbDir, "schema.sql"), "utf8");
  assert.match(schema, /CREATE TABLE IF NOT EXISTS users/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS sellers/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS properties/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS room_types/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS bookings/i);
  assert.match(schema, /CONSTRAINT chk_dates CHECK \(check_out > check_in\)/i);
  assert.match(schema, /CREATE INDEX IF NOT EXISTS idx_properties_city/i);
});

test("seed.sql populates sellers, properties, and room_types idempotently", () => {
  const seed = fs.readFileSync(path.join(dbDir, "seed.sql"), "utf8");
  assert.match(seed, /INSERT INTO sellers/i);
  assert.match(seed, /INSERT INTO properties/i);
  assert.match(seed, /INSERT INTO room_types/i);
  assert.match(seed, /ON CONFLICT \(id\) DO NOTHING/i);
});

test("checkDbHealth reports unconfigured mode cleanly when pool is null", async () => {
  const health = await checkDbHealth(null);
  assert.equal(health.configured, false);
  assert.equal(health.ok, false);
});