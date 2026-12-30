import { useState } from "react";
import MemberPicker from "./MemberPicker";
import { digits, num, today } from "../lib/format";
import { options } from "../../../database/shared/fields";
export default function DailyForm({ member: initial, kind, db, save, close, busy, error, go }) {
  const payment = kind === "payments";
  const [member, choose] = useState(initial || null);
  const [date, setDate] = useState(today());
  const [status, setStatus] = useState("حاضر");
  const [amount, setAmount] = useState("");
  const plan = db.plans.find((p) => p.id === member?.planId);
  const duplicate =
    !payment && member && db.attendance.some((r) => r.date === date && r.memberId === member.id);
  const times = ["حاضر", "ناوقت"].includes(status);
  function submit(e) {
    e.preventDefault();
    if (!member || duplicate || busy) return;
    const row = Object.fromEntries(new FormData(e.currentTarget));
    save({ ...row, date, memberId: member.id, ...(payment ? { amount: digits(amount) } : { status }) });
  }
  return (
    <div
      className="veil"
      onKeyDown={(e) => {
        if (e.key === "Escape" && !busy) close();
      }}
    >
      <form className="modal space-y-4" role="dialog" aria-modal="true" onSubmit={submit}>
        <h2>{payment ? "ثبت پرداخت" : "ثبت حاضری"}</h2>
        {!db.members.length ? (
          <button type="button" onClick={() => go("members", true)}>
            اول یک عضو ثبت کنید
          </button>
        ) : (
          <MemberPicker
            members={db.members}
            selected={member}
            choose={(m) => {
              choose(m);
              setAmount("");
            }}
          />
        )}
        {member && (
          <>
            {payment ? (
              <>
                <label>
                  مبلغ به افغانی
                  <input
                    autoFocus
                    required
                    name="amount"
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </label>
                {plan && (
                  <button type="button" className="soft" onClick={() => setAmount(String(plan.price))}>
                    قیمت بسته · {num(plan.price)} افغانی
                  </button>
                )}
                <label>
                  روش پرداخت
                  <select name="method">
                    {options(kind, "method").map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {options(kind, "status").map((v) => (
                  <button
                    type="button"
                    key={v}
                    aria-pressed={status === v}
                    className={status === v ? "" : "soft"}
                    onClick={() => setStatus(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}
            <details>
              <summary className="cursor-pointer text-muted">
                {date === today() ? "امروز" : date} · تغییر تاریخ و جزئیات
              </summary>
              <label>
                تاریخ
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
              </label>
              {payment ? (
                <label>
                  یادداشت
                  <input name="description" />
                </label>
              ) : (
                times && (
                  <div className="grid grid-cols-2 gap-3">
                    <label>
                      ورود
                      <input type="time" name="checkIn" />
                    </label>
                    <label>
                      خروج
                      <input type="time" name="checkOut" />
                    </label>
                  </div>
                )
              )}
            </details>
          </>
        )}
        {(duplicate || error) && (
          <p role="alert">{duplicate ? "حاضری این عضو برای این روز ثبت شده است." : error}</p>
        )}
        <footer>
          {member && (
            <button disabled={busy || duplicate || !date}>
              {busy ? "صبر کنید…" : payment ? "ثبت پرداخت" : "ثبت به‌عنوان «" + status + "»"}
            </button>
          )}
          <button type="button" className="soft" disabled={busy} onClick={close}>
            لغو
          </button>
        </footer>
      </form>
    </div>
  );
}
