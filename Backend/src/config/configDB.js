import pg from "pg";
import { readFile } from "node:fs/promises";
import { localPostgres } from "./localPostgres.js";

export async function transaction(pool, work) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
export async function connect(schema = "public") {
  if (!/^(public|test_[0-9a-f]{24})$/.test(schema)) throw Error("Invalid schema");
  const pool = new pg.Pool({ ...(await localPostgres()), max: 5, options: "-c search_path=" + schema });
  pool.on("error", (e) => console.error("Postgres connection", e.code));
  try {
    await transaction(pool, async (client) => {
      await client.query("SELECT pg_advisory_xact_lock(78234731)");
      if (schema !== "public") await client.query("CREATE SCHEMA " + schema);
      await client.query(
        "CREATE TABLE IF NOT EXISTS migrations(version integer PRIMARY KEY, applied_at timestamptz DEFAULT now())",
      );
      const files = ["001_core.sql", "002_member_photo.sql", "003_integrity.sql"];
      const applied = new Set(
        (await client.query("SELECT version FROM migrations")).rows.map((r) => r.version),
      );
      for (const [index, file] of files.entries()) {
        const version = index + 1;
        if (applied.has(version)) continue;
        const path = new URL("../../../database/migrations/" + file, import.meta.url);
        await client.query(await readFile(path, "utf8"));
        await client.query("INSERT INTO migrations(version) VALUES($1)", [version]);
      }
    });
    return pool;
  } catch (e) {
    await pool.end();
    throw e;
  }
}
