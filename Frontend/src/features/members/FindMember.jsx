import { useState } from "react";
import { Search } from "lucide-react";
import { Avatar } from "./PhotoPicker";
import { digits } from "../../lib/format";
const normalize = (value) =>
  digits(value).replace(/[-\s]/g, "").replaceAll("ي", "ی").replaceAll("ك", "ک").toLowerCase();
export default function FindMember({ members, quick, go }) {
  const [text, setText] = useState("");
  const key = normalize(text);
  const matches = key
    ? members.filter((m) => normalize(m.name).includes(key) || normalize(m.phone).includes(key))
    : [];
  return (
    <article>
      <div className="flex justify-between items-center gap-2 mb-2">
        <h2>پیدا کردن عضو</h2>
        <button className="soft" onClick={() => go("members")}>
          همهٔ اعضا
        </button>
      </div>
      <label className="relative">
        <Search size={21} className="absolute top-4 right-4 text-muted" />
        <input
          className="text-base pr-12 py-3"
          type="search"
          aria-label="پیدا کردن عضو"
          placeholder="نام یا شماره تماس را بنویسید"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>
      {key && !matches.length && <p>عضو پیدا نشد. نام یا شماره را بررسی کنید.</p>}
      {matches.slice(0, 6).map((m) => (
        <div key={m.id} className="line flex items-center flex-wrap gap-3">
          <Avatar photo={m.photo || (m.hasPhoto && "/api/members/" + m.id + "/photo")} />
          <div className="flex-1 min-w-36">
            <b>{m.name}</b>
            <p>
              <bdi>{m.phone}</bdi>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              ["attendance", "حاضری"],
              ["payments", "پرداخت"],
              ["renew", "تمدید"],
            ].map(([action, label]) => (
              <button key={action} className="soft px-3" onClick={() => quick(action, m)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      ))}
      {matches.length > 6 && <p>برای محدود کردن نتیجه، چند حرف دیگر بنویسید.</p>}
    </article>
  );
}
