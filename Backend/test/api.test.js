import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../src/app.js";
import { testStore } from "./support/testStore.js";

test("local Express records and backup", async (t) => {
  const store = await testStore(t);
  const server = createApp(store).listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    server.close();
  });
  const origin = "http://127.0.0.1:" + server.address().port;

  async function request(route, body, status = 200) {
    const res = await fetch(origin + "/api/" + route, {
      method: body ? "POST" : "GET",
      headers: { origin, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const result = await res.json();
    assert.equal(res.status, status, JSON.stringify(result));
    return result;
  }
  assert.deepEqual((await request("data")).members, []);
  const date = "2026-12-29",
    status = "فعال",
    name = "آزمایشی",
    phone = "0700000000",
    amount = "125";
  const save = (kind, row) => request("save", { kind, row });
  const planId = (await save("plans", { name, price: amount, status, duration: "30" })).plans[0].id;
  const memberId = (await save("members", { name, phone, status, date, planId })).members[0].id;
  await save("trainers", { name, phone, status, startDate: date });
  await save("workouts", { memberId, planName: name, exercises: "تست", duration: "10" });
  await save("attendance", { memberId, date, status: "حاضر" });
  await save("expenses", { title: name, amount, date });
  await save("payments", { memberId, date, amount, method: "نقدی" });
  const snapshot = await save("settings", { gymName: name });
  for (const rows of Object.values(snapshot)) assert.equal(rows.length, 1);
  const extra = await request("save", {
    partial: true,
    kind: "expenses",
    row: { title: name, amount, date },
  });
  assert.equal(extra.amount, 125);
  assert.equal(extra.position, undefined);
  const changed = await request("save", { partial: true, kind: "expenses", row: { ...extra, amount: 234 } });
  assert.equal(changed.version, 2);
  assert.deepEqual(await request("delete", { partial: true, kind: "expenses", row: changed }), {
    id: extra.id,
    deleted: true,
  });
  await request("save", { kind: "members", row: { name, date, status, phone: "-------" } }, 400);
  const updated = await save("expenses", { ...snapshot.expenses[0], amount: "200" });
  await request("delete", { kind: "expenses", row: updated.expenses[0] });
  await request("import", snapshot, 400);
  assert.equal((await request("data")).members.length, 1);
});
