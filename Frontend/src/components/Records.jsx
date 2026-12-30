import MemberList from "../features/members/MemberList";
import { Pencil, Trash2, Search, Inbox, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { fields } from "../../../database/shared/fields";
import { digits, num, today } from "../lib/format";
export default function Records({ db, kind, q, search, show, label, summarize }) {
  const cols = fields[kind]?.[2] || {};
  const names = useMemo(
    () => new Map([...db.members, ...db.plans].map((r) => [r.id, r.name])),
    [db.members, db.plans],
  );
  const date = today();
  const value = (r, k) =>
    k === "memberId" || k === "planId"
      ? names.get(r[k])
      : k === "status" && r.end && r.end < date
        ? "منقضی"
        : r[k];
  const [page, setPage] = useState(0);
  const pageSize = 40;
  const keyword = digits(q.trim()).toLocaleLowerCase();
  const rows = !keyword
    ? db[kind]
    : db[kind].filter((r) =>
        Object.keys(cols).some((k) =>
          digits(String(value(r, k) ?? ""))
            .toLocaleLowerCase()
            .includes(keyword),
        ),
      );
  const last = Math.max(0, Math.ceil(rows.length / pageSize) - 1);
  const current = Math.min(last, page);
  return (
    <article>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <label className="relative flex-1 min-w-44 max-w-md">
          <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="pr-10"
            aria-label="جستجو"
            type="search"
            placeholder={"جستجو در " + fields[kind][0]}
            value={q}
            onChange={(e) => {
              search(e.target.value);
              setPage(0);
            }}
          />
        </label>
        <button onClick={() => show({})}>
          <Plus size={17} /> ثبت {fields[kind][1]}
        </button>
      </div>
      <p className="flex flex-wrap items-center gap-4 my-4">
        <span>{num(rows.length)} مورد</span>
        <strong className="bg-teal-500/10 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-lg">
          {label} · {num(summarize(rows))}
        </strong>
      </p>
      {kind === "members" ? (
        <MemberList
          rows={rows.slice(current * pageSize, (current + 1) * pageSize)}
          names={names}
          show={show}
        />
      ) : (
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {Object.values(cols).map((label) => (
                  <th key={label}>{label}</th>
                ))}
                <th>مدیریت</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(current * pageSize, (current + 1) * pageSize).map((r) => (
                <tr key={r.id}>
                  {Object.keys(cols).map((k) => (
                    <td key={k} data-label={cols[k]}>
                      <bdi
                        className={
                          k === "status"
                            ? "rounded-lg px-2 py-1 whitespace-nowrap " +
                              (["فعال", "حاضر"].includes(value(r, k))
                                ? "green bg-teal-500/10"
                                : "bg-amber-500/10 text-amber-700 dark:text-amber-300")
                            : ""
                        }
                      >
                        {["salary", "amount", "price"].includes(k) && r[k] != null
                          ? num(r[k]) + " افغانی"
                          : (value(r, k) ?? "—")}
                      </bdi>
                    </td>
                  ))}
                  <td data-label="مدیریت">
                    <div className="actions flex gap-2">
                      <button className="soft" aria-label="ویرایش" onClick={() => show(r)}>
                        <Pencil size={17} />
                      </button>
                      <button className="soft red" aria-label="حذف" onClick={() => show(r, true)}>
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {last > 0 && (
        <footer>
          <button className="soft" disabled={!current} onClick={() => setPage(current - 1)}>
            قبلی
          </button>
          {num(current + 1)} از {num(last + 1)}
          <button className="soft" disabled={current === last} onClick={() => setPage(current + 1)}>
            بعدی
          </button>
        </footer>
      )}
      {!rows.length && (
        <div className="text-center py-12 text-muted">
          <Inbox className="mx-auto mb-3" size={32} />
          {q
            ? "نتیجه‌ای یافت نشد. عبارت جستجو را تغییر دهید."
            : "برای شروع، دکمهٔ ثبت " + fields[kind][1] + " را بزنید."}
        </div>
      )}
    </article>
  );
}
