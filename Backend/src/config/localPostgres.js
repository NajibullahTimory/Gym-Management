import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";
import pg from "pg";

const host = "127.0.0.1",
  port = 55438;
const base = join(process.env.LOCALAPPDATA, "HamidiGym");
const cluster = join(base, "postgres18");
const bin = process.env.GYM_PG_BIN || "C:/Program Files/PostgreSQL/18/bin";
function command(name, args) {
  return execFileSync(join(bin, name + ".exe"), args, { windowsHide: true, stdio: "ignore", timeout: 90000 });
}
function password(file) {
  if (!existsSync(file)) writeFileSync(file, randomBytes(32).toString("hex"), { flag: "wx", mode: 0o600 });
  return readFileSync(file, "utf8").trim();
}
export async function localPostgres() {
  mkdirSync(base, { recursive: true });
  const adminFile = join(base, "admin.local");
  const appFile = join(base, "app.local");
  if (!existsSync(join(cluster, "PG_VERSION"))) {
    password(adminFile);
    command("initdb", [
      "-D",
      cluster,
      "-U",
      "gym_admin",
      "--auth=scram-sha-256",
      "--pwfile=" + adminFile,
      "--encoding=UTF8",
      "--locale=C",
    ]);
    appendFileSync(
      join(cluster, "postgresql.conf"),
      "\nlisten_addresses='127.0.0.1'\nport=55438\nshared_buffers='32MB'\nmax_connections=24\n",
    );
  }
  try {
    command("pg_ctl", ["status", "-D", cluster]);
  } catch (e) {
    if (e.status !== 3) throw e;
    command("pg_ctl", ["start", "-D", cluster, "-l", join(base, "postgres.log"), "-w"]);
  }
  const config = {
    host,
    port,
    user: "gym_app",
    database: "hamidi_gym",
    password: password(appFile),
    connectionTimeoutMillis: 5000,
  };
  if (!existsSync(join(base, "ready"))) {
    const admin = new pg.Client({
      ...config,
      database: "postgres",
      user: "gym_admin",
      password: password(adminFile),
    });
    await admin.connect();
    try {
      if (!/^[0-9a-f]{64}$/.test(config.password)) throw Error("Invalid gym credentials");
      if (!(await admin.query("SELECT FROM pg_roles WHERE rolname='gym_app'")).rowCount)
        await admin.query("CREATE ROLE gym_app LOGIN PASSWORD '" + config.password + "'");
      if (!(await admin.query("SELECT FROM pg_database WHERE datname='hamidi_gym'")).rowCount)
        await admin.query("CREATE DATABASE hamidi_gym OWNER gym_app");
      writeFileSync(join(base, "ready"), "18");
    } finally {
      await admin.end();
    }
  }
  return config;
}
