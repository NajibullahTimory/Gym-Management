import { num } from "../lib/format";
export default function Summary({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map(([label, value, Icon, tone, unit]) => (
        <article key={label} className="flex gap-3 items-center">
          <span className={"shrink-0 rounded-2xl p-3 " + tone}>
            <Icon size={22} />
          </span>
          <div className="min-w-0">
            <span className="text-muted text-xs">{label}</span>
            <div className="text-xl font-bold wrap-anywhere">
              <bdi>{num(value)}</bdi> <small className="font-normal">{unit}</small>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
