import { today, digits } from "../../lib/format";
export function legacy() {
  const data = {};
  for (const [k, key] of Object.entries({
    members: "gym_members",
    plans: "gym_membership_plans",
    payments: "payments",
    attendance: "gym_attendance",
    trainers: "gym_trainers",
    expenses: "gym_expenses",
    workouts: "gym_workout_plans",
  })) {
    data[k] = JSON.parse(localStorage.getItem(key) || "[]");
    for (const r of data[k]) {
      r.status =
        {
          Active: "فعال",
          Inactive: "غیرفعال",
          Present: "حاضر",
          Absent: "غایب",
          Late: "ناوقت",
          Leave: "رخصت",
        }[r.status] ||
        r.status ||
        "فعال";
      if (k === "members") r.date ||= today();
      if (r.duration) {
        const val = digits(String(r.duration)).trim();
        const m = val.match(/^(\d+)\s*(days?|weeks?|months?|years?)?$/i);
        if (m) r.duration = String(Number(m[1]) * ({ w: 7, m: 30, y: 365 }[m[2]?.toLowerCase()[0]] || 1));
      }
      if (r.phone) r.phone = digits(String(r.phone));
      if (k === "payments") {
        const matches = data.members.filter((m) => m.name === r.member);
        if (!r.memberId && matches.length !== 1)
          throw Error("نام عضو در پرداخت یافت نشد یا تکراری است: " + r.member);
        r.memberId ||= matches[0].id;
        r.method = r.method === "Cash" ? "نقدی" : "دیگر";
      }
    }
  }
  for (const member of data.members) {
    const plan = data.plans.find((p) => p.name === member.plan);
    if (plan) member.planId = plan.id;
  }
  if (!Object.values(data).some((a) => a.length)) throw Error("اطلاعات قبلی در این مرورگر یافت نشد.");
  const settings = localStorage.getItem("gym_settings");
  data.settings = settings ? [JSON.parse(settings)] : [];
  return data;
}
