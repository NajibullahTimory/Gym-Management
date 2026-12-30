import { useState } from "react";
import { today, digits, num } from "../../lib/format";
import PhotoPicker, { Avatar } from "./PhotoPicker";
import { endDate, renewalStart } from "./dates";
export default function MemberForm({ row, db, renew, save, close, error, busy }) {
  const [photo, setPhoto] = useState(
    row.photo || (row.hasPhoto ? "/api/members/" + row.id + "/photo?v=" + row.version : null),
  );
  const [warning, setWarning] = useState("");
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(row.date || today());
  const [planId, setPlan] = useState(
    renew && !db.plans.some((p) => p.id === row.planId && p.status === "فعال") ? "" : row.planId || "",
  );
  const plan = db.plans.find((p) => p.id === planId);
  const [duration, setDuration] = useState(String(plan?.duration || 30));
  const [end, setEnd] = useState(row.end || "");
  const start = renew ? renewalStart(row, today()) : date;
  const finish = renew ? endDate(start, Number(duration)) : end;
  function submit(e) {
    e.preventDefault();
    if (busy || loading || (renew && !finish)) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!renew) {
      data.phone = digits(data.phone);
      data.age = digits(data.age);
    }
    save({
      ...row,
      ...data,
      photo: photo?.startsWith("/api/") ? undefined : photo,
      date,
      planId,
      end: finish,
      status: renew ? "فعال" : data.status,
    });
  }
  return (
    <div
      className="veil"
      onKeyDown={(e) => {
        if (e.key === "Escape" && !busy) close();
      }}
    >
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-heading"
        onSubmit={submit}
      >
        <h2 id="member-heading">{renew ? "تمدید عضویت" : row.id ? "ویرایش عضو" : "ثبت عضو جدید"}</h2>
        {renew ? (
          <div className="flex items-center gap-3 mb-4">
            <Avatar photo={photo} />
            <div>
              <b>{row.name}</b>
              <p>پایان فعلی · {row.end || "تعیین نشده"}</p>
            </div>
          </div>
        ) : (
          <>
            <PhotoPicker {...{ photo, setPhoto, loading, setLoading, setWarning }} />
            <div className="grid sm:grid-cols-2 gap-3">
              <label>
                نام و تخلص
                <input autoFocus name="name" required defaultValue={row.name} />
              </label>
              <label>
                شماره تماس
                <input
                  name="phone"
                  dir="ltr"
                  type="tel"
                  placeholder="۰۷۰ ۱۲۳ ۴۵۶۷"
                  required
                  defaultValue={row.phone}
                />
              </label>
            </div>
          </>
        )}
        <label className="mt-3">
          بستهٔ عضویت
          <select
            name="planId"
            value={planId}
            onChange={(e) => {
              const id = e.target.value;
              setPlan(id);
              const days = db.plans.find((p) => p.id === id)?.duration;
              if (days) setDuration(String(days));
              if (!renew) setEnd(days ? endDate(date, days) : "");
            }}
          >
            <option value="">بدون بسته · تعیین دستی</option>
            {db.plans
              .filter((p) => p.status === "فعال" || (!renew && p.id === row.planId))
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} · {num(p.duration)} روز · {num(p.price)} افغانی
                </option>
              ))}
          </select>
        </label>
        {renew ? (
          <>
            <label>
              مدت تمدید به روز
              <input
                autoFocus
                inputMode="numeric"
                required
                value={duration}
                onChange={(e) => setDuration(digits(e.target.value))}
              />
            </label>
            <div className="bg-surface p-3 my-3 rounded-xl">
              آغاز دوره · <bdi>{start}</bdi>
              <br />
              پایان جدید · <bdi>{finish || "مدت بین ۱ تا ۳۶۵۰۰ روز وارد کنید"}</bdi>
            </div>
            <p>عضویت فعال می‌شود. مبلغ دریافتی را جداگانه در بخش پرداخت‌ها ثبت کنید.</p>
          </>
        ) : (
          <details open={!!row.id} className="mt-3">
            <summary className="cursor-pointer text-muted">
              سن، وضعیت و تاریخ‌ها {end && " · پایان " + end}
            </summary>
            <div className="grid sm:grid-cols-2 gap-3">
              {" "}
              <label>
                سن (اختیاری)
                <input name="age" inputMode="numeric" defaultValue={row.age} />
              </label>
              <label>
                وضعیت
                <select name="status" defaultValue={row.status || "فعال"}>
                  <option>فعال</option>
                  <option>غیرفعال</option>
                </select>
              </label>
              <label>
                آغاز عضویت
                <input
                  name="date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (plan) setEnd(endDate(e.target.value, plan.duration));
                  }}
                />
              </label>
              <label>
                پایان عضویت
                <input
                  name="end"
                  type="date"
                  min={date}
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                />
              </label>
            </div>
          </details>
        )}
        {(warning || error) && <p role="alert">{warning || error}</p>}
        <footer>
          <button disabled={busy || loading || (renew && !finish)}>
            {busy ? "در حال ذخیره…" : renew ? "تأیید تمدید" : row.id ? "ذخیره تغییرات" : "ثبت عضو"}
          </button>
          <button type="button" className="soft" disabled={busy} onClick={close}>
            لغو
          </button>
        </footer>
      </form>
    </div>
  );
}
