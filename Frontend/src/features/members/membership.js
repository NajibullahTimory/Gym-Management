import { today } from "../../lib/format";
export function activeMembers(rows) {
  const date = today();
  return rows.filter((m) => m.status === "فعال" && m.date <= date && (!m.end || m.end >= date));
}
export function presentToday(rows) {
  const date = today();
  return rows.filter((r) => r.date === date && ["حاضر", "ناوقت"].includes(r.status)).length;
}
