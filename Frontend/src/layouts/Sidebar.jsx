import { Dumbbell, ChevronDown } from "lucide-react";
import { sections, title } from "../app/sections";
export function Sidebar({ open, settings, kind, go, toggle }) {
  const other = ["trainers", "plans", "workouts", "settings"];
  function link(k) {
    const { Icon } = sections[k];
    return (
      <button
        key={k}
        aria-current={kind === k ? "page" : undefined}
        className={"w-full text-base " + (kind === k ? "active" : "")}
        onClick={() => go(k)}
      >
        <Icon size={21} />
        {title(k)}
      </button>
    );
  }
  return (
    <>
      <aside className={open ? "visible" : ""}>
        <h2 className="flex items-center gap-3 border-b border-white/10 pb-5 pt-2 mb-4">
          <Dumbbell className="text-teal-300" /> {settings.gymName || "باشگاه حمیدی"}
        </h2>
        {Object.keys(sections)
          .filter((k) => !other.includes(k))
          .map(link)}
        <details open={other.includes(kind)} className="border-t border-white/15 mt-2 pt-2">
          <summary className="flex cursor-pointer items-center gap-3 py-3 px-4 text-base">
            <ChevronDown size={21} />
            بخش‌های دیگر
          </summary>
          {other.map(link)}
        </details>
      </aside>
      {open && <div className="shade" onClick={() => toggle(false)} />}
    </>
  );
}
