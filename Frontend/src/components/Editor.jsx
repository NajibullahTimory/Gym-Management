import React from "react";
import { fields, types, options, required } from "../../../database/shared/fields";
import { today, digits } from "../lib/format";
export default function Editor({ kind, row, db, close, save, busy, error, remove }) {
  const [, name, keys] = fields[kind];
  return (
    <div className="veil">
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        onSubmit={(e) => {
          e.preventDefault();
          const next = { ...row, ...Object.fromEntries(new FormData(e.target)) };
          for (const k in keys) if (["tel", "number"].includes(types[k])) next[k] = digits(next[k]);
          save(next);
        }}
      >
        <h2>{remove ? "حذف " + name : row.id ? "ویرایش " + name : "ثبت " + name}</h2>
        {remove ? (
          <p>
            آیا می‌خواهید «{row.name || row.title || row.planName || row.date}» را حذف کنید؟ این کار برگشت
            ندارد.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3.5">
            {Object.entries(keys).map(([k, label]) => {
              const list = k === "memberId" ? db.members : k === "planId" ? db.plans : null;
              const vals = options(kind, k);
              const props = {
                name: k,
                required: required(kind, k),
                defaultValue: row[k] ?? (["date", "startDate"].includes(k) ? today() : vals?.[0] || ""),
              };
              return (
                <label key={k}>
                  {label}
                  {props.required ? " *" : ""}
                  {list ? (
                    <select {...props}>
                      <option value="">
                        {list.length ? "انتخاب کنید" : k === "memberId" ? "اول عضو ثبت کنید" : "بدون بسته"}
                      </option>
                      {list.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} {m.phone}
                        </option>
                      ))}
                    </select>
                  ) : vals ? (
                    <select {...props}>
                      {vals.map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      {...props}
                      type={types[k] === "number" ? "text" : types[k] || "text"}
                      inputMode={types[k] === "number" ? "numeric" : undefined}
                      maxLength={2000}
                    />
                  )}
                </label>
              );
            })}
          </div>
        )}
        {error && <p role="alert">{error}</p>}
        <footer>
          <button disabled={busy} className={remove ? "danger" : ""}>
            {busy ? "صبر کنید…" : remove ? "حذف شود" : "ذخیره"}
          </button>
          <button disabled={busy} className="soft" type="button" onClick={close}>
            لغو
          </button>
        </footer>
      </form>
    </div>
  );
}
