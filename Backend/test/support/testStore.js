import { randomBytes } from "node:crypto";
import { openStore } from "../../src/services/records.js";
export async function testStore(t) {
  const store = await openStore("test_" + randomBytes(12).toString("hex"));
  t.after(() => store.close());
  return store;
}
