import { Menu, Sun, Moon, CalendarDays } from "lucide-react";
import { title } from "../app/sections";
export function Header({ go, kind, toggle, dark, theme }) {
  const ThemeIcon = dark ? Sun : Moon;
  return (
    <header>
      <button className="soft min-[901px]:hidden" aria-label="منو" onClick={() => toggle(true)}>
        <Menu size={20} />
      </button>
      {kind !== "home" && (
        <button className="soft" onClick={() => go("home")}>
          خانه
        </button>
      )}
      <h1 className="flex-1">{title(kind)}</h1>
      <span className="hidden sm:flex items-center gap-2 text-muted">
        <CalendarDays size={17} />
        {new Date().toLocaleDateString("fa-AF", { dateStyle: "full" })}
      </span>
      <button className="soft bg-paper px-3" aria-label="تغییر روشنی" onClick={() => theme(!dark)}>
        <ThemeIcon size={19} />
      </button>
    </header>
  );
}
