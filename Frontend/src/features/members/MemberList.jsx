import { Pencil, Trash2, CalendarPlus } from "lucide-react";
import { Avatar } from "./PhotoPicker";
import { today, num } from "../../lib/format";
export default function MemberList({ rows, names, show }) {
  const date = today();
  return (
    <div className="divide-y divide-line">
      {rows.map((row) => {
        const expired = row.end && row.end < date;
        const days = row.end ? Math.round((Date.parse(row.end) - Date.parse(date)) / 86400000) : null;
        const status = expired
          ? "منقضی"
          : row.status !== "فعال"
            ? row.status
            : row.date > date
              ? "آغاز نشده"
              : "فعال";
        return (
          <div key={row.id} className="py-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-44">
              <Avatar
                photo={row.photo || (row.hasPhoto && "/api/members/" + row.id + "/photo?v=" + row.version)}
              />
              <div className="min-w-0 wrap-anywhere">
                <b>{row.name}</b>
                <p dir="ltr">{row.phone}</p>
              </div>
            </div>
            <div className="flex-1 min-w-40">
              <b>{names.get(row.planId) || "بدون بسته"}</b>
              <p>
                پایان · <bdi>{row.end || "تعیین نشده"}</bdi>
              </p>
            </div>
            <div className="min-w-24">
              <b className={status === "فعال" ? "green" : "red"}>{status}</b>
              <p>{days === 0 ? "پایان امروز" : days > 0 ? num(days) + " روز تا پایان" : ""}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => show(row, false, true)}>
                <CalendarPlus size={17} />
                تمدید
              </button>
              <button className="soft px-3" aria-label="ویرایش" onClick={() => show(row)}>
                <Pencil size={17} />
              </button>
              <button className="soft red px-3" aria-label="حذف" onClick={() => show(row, true)}>
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
