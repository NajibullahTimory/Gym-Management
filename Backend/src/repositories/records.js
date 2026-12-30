import { randomUUID } from "node:crypto";
import { fields } from "../../../database/shared/fields.js";
import { validate } from "../services/validation.js";

// Only the application's fixed metadata supplies SQL identifiers.
const tables = Object.keys(fields);
function projection(table, compact) {
  const columns = ["id", "version", ...Object.keys(fields[table][2])].map((key) => '"' + key + '"');
  if (table === "members") columns.push(compact ? 'photo IS NOT NULL AS "hasPhoto"' : "photo");
  return columns.join(",");
}
function snapshotQuery(compact) {
  const parts = tables.map(
    (table) =>
      "'" +
      table +
      "', (SELECT COALESCE(json_agg(json_strip_nulls(row_to_json(r))),'[]') FROM (SELECT " +
      projection(table, compact) +
      " FROM " +
      table +
      " ORDER BY position DESC) r)",
  );
  return "SELECT json_build_object(" + parts.join(",") + ") AS result";
}
const full = snapshotQuery(false),
  compactView = snapshotQuery(true);
export async function list(client, compact = false) {
  const { result } = (await client.query(compact ? compactView : full)).rows[0];
  for (const row of result.attendance)
    for (const key of ["checkIn", "checkOut"]) if (row[key]) row[key] = row[key].slice(0, 5);
  return result;
}
export async function memberPhoto(client, id) {
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)) return;
  const { rows } = await client.query("SELECT photo FROM members WHERE id=$1", [id]);
  return rows[0]?.photo;
}
export async function save(client, kind, input, remove = false, partial = false) {
  if (!tables.includes(kind) || !input || typeof input !== "object") throw Error("درخواست نادرست است.");
  const id = kind === "settings" ? "gym" : input.id || randomUUID();
  const conflict = () => {
    throw Error("این ردیف تغییر کرده، صفحه را تازه کنید.");
  };
  if (remove) {
    if (!input.id || kind === "settings") throw Error("حذف امکان ندارد.");
    if (
      !(await client.query("DELETE FROM " + kind + " WHERE id=$1 AND version=$2", [id, input.version]))
        .rowCount
    )
      conflict();
    return { id, deleted: true };
  }
  const row = validate(kind, input);
  const keys = Object.keys(fields[kind][2]);
  if (kind === "members" && Object.hasOwn(input, "photo")) {
    if (input.photo != null) {
      const prefix = "data:image/webp;base64,";
      if (typeof input.photo !== "string" || input.photo.length > 32768 || !input.photo.startsWith(prefix))
        throw Error("عکس معتبر نیست.");
      const bytes = Buffer.from(input.photo.slice(prefix.length), "base64");
      if (
        bytes.length < 20 ||
        bytes.toString("ascii", 0, 4) !== "RIFF" ||
        bytes.toString("ascii", 8, 12) !== "WEBP" ||
        bytes.readUInt32LE(4) + 8 !== bytes.length
      )
        throw Error("عکس معتبر نیست.");
      row.photo = input.photo;
    }
    keys.push("photo");
  }
  const columns = keys.map((k) => '"' + k + '"');
  const params = keys.map((_, i) => "$" + (i + 2));
  const args = [id, ...keys.map((k) => row[k] ?? null)];
  const returning = partial ? " RETURNING json_strip_nulls(row_to_json(" + kind + ".*)) AS item" : "";
  let result;
  if (input.id) {
    const changes = columns.map((k, i) => k + "=" + params[i]);
    const sql =
      "UPDATE " +
      kind +
      " SET " +
      changes.join(",") +
      ",version=version+1 WHERE id=$1 AND version=$" +
      (args.length + 1);
    result = await client.query(sql + returning, [...args, input.version]);
    if (!result.rowCount) conflict();
  } else {
    result = await client.query(
      "INSERT INTO " +
        kind +
        " (id," +
        columns.join(",") +
        ") VALUES ($1," +
        params.join(",") +
        ")" +
        returning,
      args,
    );
  }
  if (!partial) return id;
  const { position, ...item } = result.rows[0].item;
  for (const key of ["checkIn", "checkOut"]) if (item[key]) item[key] = item[key].slice(0, 5);
  return item;
}
