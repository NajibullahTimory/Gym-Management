import BackupPanel from "../features/backup/BackupPanel";
import { Building2 } from "lucide-react";
export default function SettingsPage({ setDb, run, say, show, settings }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <article>
        <h2 className="flex items-center gap-2 mb-5">
          <Building2 size={21} />
          {settings.gymName || "باشگاه حمیدی"}
        </h2>
        {[
          ["شماره تماس", settings.phone],
          ["نشانی", settings.address],
          ["ایمیل", settings.email],
        ].map(([name, value]) => (
          <div key={name} className="line flex flex-wrap justify-between gap-2">
            <span className="text-muted">{name}</span>
            <bdi className="wrap-anywhere">{value || "ثبت نشده"}</bdi>
          </div>
        ))}
        <button className="mt-4" onClick={() => show(settings)}>
          ویرایش مشخصات باشگاه
        </button>
      </article>
      <BackupPanel {...{ setDb, run, say }} />
    </div>
  );
}
