import { save } from "../repositories/records.js";
const order = ["plans", "members", "payments", "expenses", "attendance", "workouts", "trainers", "settings"];
export async function restore(client, data) {
  if (!data || typeof data !== "object" || !order.every((k) => Array.isArray(data[k])))
    throw Error("فایل پشتیبان معتبر نیست.");
  await client.query("LOCK TABLE " + order.join(",") + " IN SHARE ROW EXCLUSIVE MODE");
  const ids = { members: new Map(), plans: new Map() };
  for (const kind of order) {
    const exists = (await client.query("SELECT 1 FROM " + kind + " LIMIT 1")).rowCount;
    if (exists && kind === "settings") continue;
    if (exists) throw Error("برای جلوگیری از تکرار، انتقال تنها به دیتابیس خالی ممکن است.");
    if (kind === "members" && data.members.some((m) => m.hasPhoto && !m.photo))
      throw Error("عکس‌ها در فایل موجود نیستند. نسخهٔ کامل را انتخاب کنید.");
    for (const item of [...(data[kind] || [])].reverse()) {
      const { id, version, ...row } = item;
      if (row.memberId) row.memberId = ids.members.get(String(row.memberId)) || "missing";
      if (row.planId) row.planId = ids.plans.get(String(row.planId)) || "missing";
      if (ids[kind]?.has(String(id))) throw Error("شناسه تکراری است.");
      const newId = await save(client, kind, row);
      ids[kind]?.set(String(id), newId);
    }
  }
}
