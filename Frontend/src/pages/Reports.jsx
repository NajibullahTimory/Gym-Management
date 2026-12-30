import Summary from "../components/Summary";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { activeMembers } from "../features/members/membership";
import { useMemo, useState } from "react";
import { num, today } from "../lib/format";
export default function Reports({ db, go }) {
  const [from, setFrom] = useState(today().slice(0, 7) + "-01"),
    [to, setTo] = useState(today());
  const { income, cost, entries } = useMemo(() => {
    const inRange = (r) => (!from || r.date >= from) && (!to || r.date <= to);
    const payments = db.payments.filter(inRange);
    const expenses = db.expenses.filter(inRange);
    const total = (rows) => rows.reduce((s, r) => s + Number(r.amount), 0);
    const income = total(payments),
      cost = total(expenses);
    const entries = [...payments, ...expenses].sort((a, b) => b.date.localeCompare(a.date));
    return { income, cost, entries };
  }, [db.payments, db.expenses, from, to]);
  const soon = new Date(Date.now() + 7 * 86400000).toLocaleDateString("sv-SE");
  const date = today();
  const active = activeMembers(db.members);
  const ending = active.filter((m) => m.end && m.end <= soon).sort((a, b) => a.end.localeCompare(b.end));
  const names = useMemo(() => new Map(db.members.map((m) => [m.id, m.name])), [db.members]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <h2>گزارش مالی</h2>
        {
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <label>
              از
              <input type="date" value={from} max={to} onChange={(e) => setFrom(e.target.value)} />
            </label>
            <label>
              تا
              <input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} />
            </label>
            <button onClick={() => window.print()}>چاپ گزارش</button>
          </div>
        }
      </div>
      <Summary
        items={[
          ["درآمد", income, TrendingUp, "bg-teal-50 text-teal-700", "افغانی"],
          ["مصارف", cost, TrendingDown, "bg-rose-50 text-rose-700", "افغانی"],
          ["مانده", income - cost, Wallet, "bg-indigo-50 text-indigo-700", "افغانی"],
        ]}
      />
      <div className="grid gap-3.5 min-[901px]:grid-cols-2">
        <article>
          <h3>معاملات این دوره</h3>
          {!entries.length && <p>هنوز معامله‌ای ثبت نشده است.</p>}
          {entries.map((r) => (
            <div className="line flex items-center justify-between gap-2" key={r.id}>
              <div>
                {r.title || names.get(r.memberId)}
                <small>{r.date}</small>
              </div>
              <b className={r.title ? "red" : "green"} dir="ltr">
                {r.title ? "−" : "+"}
                {num(r.amount)}
              </b>
            </div>
          ))}
        </article>
        <article>
          <h3>پایان عضویت در هفت روز آینده</h3>
          {!ending.length && <p>عضوی در این فهرست نیست.</p>}
          {ending.map((m) => (
            <div key={m.id} className="line flex items-center justify-between gap-2">
              {m.name}
              <b>{m.end}</b>
            </div>
          ))}
          <h3 className="mt-5">اعضای منقضی‌شده</h3>
          <p>{num(db.members.filter((m) => m.end && m.end < date).length)} نفر</p>
          <button className="soft" onClick={() => go("members")}>
            دیدن اعضا
          </button>
        </article>
      </div>
    </>
  );
}
