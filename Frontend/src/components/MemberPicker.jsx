import { useState } from "react";
import { digits } from "../lib/format";
import { Avatar } from "../features/members/PhotoPicker";
export default function MemberPicker({ members, selected, choose }) {
  const [search, setSearch] = useState("");
  const key = digits(search.trim()).replace(/[- ]/g, "");
  const rows = members.filter((m) =>
    digits(m.name + m.phone)
      .replace(/[- ]/g, "")
      .includes(key),
  );
  if (selected)
    return (
      <div className="flex items-center gap-3 rounded-xl bg-surface p-3">
        <Avatar photo={selected.photo || (selected.hasPhoto && "/api/members/" + selected.id + "/photo")} />
        <div className="flex-1">
          <b>{selected.name}</b>
          <p dir="ltr">{selected.phone}</p>
        </div>
        <button type="button" className="soft" onClick={() => choose(null)}>
          تغییر عضو
        </button>
      </div>
    );
  return (
    <section>
      <label>
        عضو را انتخاب کنید
        <input
          autoFocus
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="نام یا شماره تماس"
        />
      </label>
      <div className="max-h-52 overflow-auto divide-y divide-line">
        {rows.slice(0, 50).map((m) => (
          <button
            type="button"
            key={m.id}
            className="w-full justify-between bg-paper hover:bg-surface text-ink"
            onClick={() => choose(m)}
          >
            {m.name}
            <bdi className="text-muted">{m.phone}</bdi>
          </button>
        ))}
      </div>
      {!rows.length && <p>عضو پیدا نشد.</p>}
      {rows.length > 50 && <small>برای دیدن نام‌های دیگر جستجو کنید.</small>}
    </section>
  );
}
