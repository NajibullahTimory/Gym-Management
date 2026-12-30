import { connect, transaction } from "../config/configDB.js";
import { list, save, memberPhoto } from "../repositories/records.js";
import { restore } from "./restore.js";

export async function openStore(schema) {
  const db = await connect(schema);
  return {
    db,
    list: (compact = false) => list(db, compact),
    photo: (id) => memberPhoto(db, id),
    save: (...args) => save(db, ...args),
    importAll: (data) => transaction(db, (client) => restore(client, data)),
    async close() {
      try {
        if (schema?.startsWith("test_")) await db.query("DROP SCHEMA " + schema + " CASCADE");
      } finally {
        await db.end();
      }
    },
  };
}
