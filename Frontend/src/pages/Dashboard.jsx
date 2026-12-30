import { UserPlus, CalendarCheck, Wallet, CalendarPlus, ChevronLeft } from "lucide-react";
import { activeMembers, presentToday } from "../features/members/membership";
import { num, today } from "../lib/format";
import FindMember from "../features/members/FindMember";
const actions = [
  ["members", "عضو جدید", UserPlus, "bg-teal-100 text-teal-800"],
  ["attendance", "ثبت حاضری", CalendarCheck, "bg-blue-100 text-blue-800"],
  ["payments", "گرفتن پول", Wallet, "bg-violet-100 text-violet-800"],
  ["renew", "تمدید عضویت", CalendarPlus, "bg-orange-100 text-orange-800"],
];
export default function Dashboard({ db, go, quick }) {
  const date = today();
  const income = db.payments.reduce((sum, r) => (r.date === date ? sum + r.amount : sum), 0);
  return (
    <>
      <section className="hero">
        <h2 className="text-xl sm:text-3xl mb-3">{db.settings[0]?.gymName || "باشگاه حمیدی"}</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-base">
          <span>{num(activeMembers(db.members).length)} عضو فعال</span>
          <span>{num(presentToday(db.attendance))} حاضر امروز</span>
        </div>
      </section>
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {actions.map(([id, label, Icon, color]) => (
          <button
            key={id}
            className="bg-paper hover:bg-paper hover:border-teal-500 hover:shadow-md border border-line rounded-2xl flex-col py-5 gap-3 text-ink text-base sm:text-lg"
            onClick={() => quick(id)}
          >
            <span className={"p-4 rounded-2xl " + color}>
              <Icon size={30} />
            </span>
            {label}
          </button>
        ))}
      </section>
      <FindMember members={db.members} quick={quick} go={go} />
      <button className="soft w-full justify-between bg-paper flex-wrap py-4" onClick={() => go("reports")}>
        <span>پول دریافتی امروز · {num(income)} افغانی</span>
        <span className="flex gap-2 items-center">
          گزارش کامل
          <ChevronLeft size={17} />
        </span>
      </button>
    </>
  );
}
