import { useEffect, useState } from "react";

import {
  MdPeople,
  MdAttachMoney,
  MdTrendingUp,
  MdFitnessCenter,
  MdTrendingDown,
  MdPersonAdd,
} from "react-icons/md";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
// اسم های ذخیره استرج
const MEMBERS_KEY = "gym_members";
const PAYMENTS_KEY = "gym_payments";
const EXPENSES_KEY = "gym_expenses";
const ATTENDANCE_KEY = "gym_attendance";

function Dashboard() {
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [attendance, setAttendance] = useState([]);


  //useEfect برای اجرای کد در یک زمان خاص
  useEffect(() => {
    loadDashboardData();
    // زمان احرا شدن کامپوننت اطلاحات استرج را نمایش بده
  }, []);

  // نولیش کلوزینگ اوپراتور اگر مقدار سمت چپ نول یا اندیفایند بود برو سمت راست اگر هیچ کدام نبود 0 قرار بده
  function getAmount(item) {
    const amount =
      item.amount ?? item.price ?? item.total ?? item.payment ?? item.value ?? 0;

      // استرینگ و اعلامت های اضافی حذف میکند و تبدیل میکند به عدد خالص
    const number = Number(
      String(amount).replace(
        //ریگولر ایکسپریشن
        /[^0-9.-]/g,//  یعنی گلوبل .همه را انتخاب 
        ""
      )
    );
      // میورسد آیا نمبر معتبر است 
    return Number.isFinite(number)
      ? number // اگر شرط درست بود
      : 0; // اگر غلط بود
  }

  // محاسبه کل درامد
  // مجموعه کل هزینه داخل ازی متغیر گذاشتیم
  const totalRevenue = payments.reduce(
    (total, payment) => {
      return total + getAmount(payment);
    },
    0
  );
// محاسبه مصارف
  const totalExpenses = expenses.reduce(
    (total, expense) => {
      return total + getAmount(expense);
    },
    0
  );

  const totalprofit = totalRevenue - totalExpenses;

    //این کد انتحان میشه و اجرا میشه اگر خطا داشت بفرست به کچ
  function loadDashboardData() {
    // اطلاحات را از استرج به جیسون پارس تبدیل میکند 
    try {
      const savedMembers =
        localStorage.getItem(MEMBERS_KEY);

      const savedPayments =
        localStorage.getItem(PAYMENTS_KEY);

      const savedExpenses =
        localStorage.getItem(EXPENSES_KEY);

      const savedAttendance =
        localStorage.getItem(ATTENDANCE_KEY);
      //اطلاحات ممبر از استرج میگیریم تبدیل میشود به اری ار آبجکت ها
      setMembers(
        savedMembers
          ? JSON.parse(savedMembers)
          : []
      );
      //برای نگهداری پرداختی ها
      setPayments(
        savedPayments
          ? JSON.parse(savedPayments)
          : []
      );
      // نگهداری مصرف های باشگاه
      setExpenses(
        savedExpenses
          ? JSON.parse(savedExpenses)
          : []
      );
      // برای حاظر وغیر حاظر
      setAttendance(
        savedAttendance
          ? JSON.parse(savedAttendance)
          : []
      );
    } catch (error) {
      console.error(
        "Dashboard data error:",
        error
      );

      setMembers([]);
      setPayments([]);
      setExpenses([]);
      setAttendance([]);
    }
  }

  return (
    <main className="min-h-screen p-6 text-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Gym Dashboard
        </h1>

        <p className="mt-2 text-white">
          اول اخلاق بعد ورزش
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

        <Card className="p-0 border border-blue-500/10 bg-[#325E6A] shadow-[8px_8px_20px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[12px_12px_30px_rgba(0,0,0,0.45)]">

          <CardHeader className="p-6">

            <div className="flex items-start justify-between">

              <div>

                <CardTitle className="text-lg text-white">

                  Total Members

                </CardTitle>

                <CardDescription className="mt-1 text-slate-400">
                  All gym members
                </CardDescription>
              </div>

              <div className="rounded-2xl bg-blue-500/10 p-3">
                <MdPeople
                  size={28}
                  className="text-blue-500"
                />
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-6 pb-6">
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-white">
                {members.length}
              </span>

              <span className="text-sm font-medium text-green-400">
                Active
              </span>
            </div>
          </CardContent>
        </Card>

        <Card
          className="p-0 border border-green-500/10 bg-[#325E6A] shadow-[8px_8px_20px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:shadow-[12px_12px_30px_rgba(0,0,0,0.45)]">
          
          <CardHeader className="p-6">
            
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg text-white">
                  Monthly Revenue
                </CardTitle>

                <CardDescription className="mt-1 text-slate-400">
                  Total income
                </CardDescription>
              </div>

              <div className="rounded-2xl bg-green-500/10 p-3">
                <MdAttachMoney
                  size={28}
                  className="text-green-500"
                />
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-6 pb-6">
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-white">
                {totalRevenue.toLocaleString()} AFN
              </span>

              <span className="flex items-center gap-1 text-sm font-medium text-green-400">
                <MdTrendingUp />

                Income
              </span>
            </div>
          </CardContent>
        </Card>

        <Card
          className="
    p-0
    border border-red-500/10
    bg-[#325E6A]
    shadow-[8px_8px_20px_rgba(0,0,0,0.35)]
    transition-all
    duration-300
    hover:-translate-y-1
    hover:border-red-500/30
    hover:shadow-[12px_12px_30px_rgba(0,0,0,0.45)]
  "
        >
          <CardHeader className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg text-white">
                  Expenses
                </CardTitle>

                <CardDescription className="mt-1 text-slate-400">
                  Total expenses
                </CardDescription>
              </div>

              <div className="rounded-2xl bg-red-500/10 p-3">
                <MdTrendingDown
                  size={28}
                  className="text-red-500"
                />
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-6 pb-6">
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-white">
                {totalExpenses.toLocaleString()} AFN
              </span>

              <span className="flex items-center gap-1 text-sm font-medium text-red-400">
                <MdTrendingDown />

                Expense
              </span>
            </div>
          </CardContent>
        </Card>

        <Card
          className="
    p-0
    border border-yellow-500/10
    bg-[#325E6A]
    shadow-[8px_8px_20px_rgba(0,0,0,0.35)]
    transition-all
    duration-300
    hover:-translate-y-1
    hover:border-yellow-500/30
    hover:shadow-[12px_12px_30px_rgba(0,0,0,0.45)]
  "
        >
          <CardHeader className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg text-white">
                  Attendance
                </CardTitle>

                <CardDescription className="mt-1 text-slate-400">
                  Today's attendance
                </CardDescription>
              </div>

              <div className="rounded-2xl bg-yellow-500/10 p-3">
                <MdFitnessCenter
                  size={28}
                  className="text-yellow-500"
                />
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-6 pb-6">
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-white">
                {attendance.length}
              </span>

              <span className="flex items-center gap-1 text-sm font-medium text-yellow-400">
                <MdFitnessCenter />

                Today
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
       {/* تبل آخرین اعضای ثبت شده// */}
      <Card className="mt-6 overflow-hidden border border-slate-700/50 bg-[#325E6A] shadow-[8px_8px_20px_rgba(0,0,0,0.35)]">
        <CardHeader className="border-b border-slate-600/40 p-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl text-white">
                Latest Registered Members
              </CardTitle>
                {/* // از کامپوننت کارت می آید// */}
              <CardDescription className="mt-1 text-slate-400">
                Recently added gym members
              </CardDescription>
            </div>

            <div className="rounded-2xl bg-blue-500/10 p-3">
              <MdPersonAdd
                size={26}
                className="text-blue-400"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* // اگر میمبرز خالی بود یک شرط را اجرا کن در غیر این صورت شرط بعدی// */}
          {members.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <MdPeople
                size={42}
                className="mb-3 text-slate-500"
              />

              <p className="text-base font-medium text-slate-300">
                No members registered yet
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Registered members will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full ">
                <thead>
                  <tr className="border-b border-slate-600/40 text-left">
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Member
                    </th>

                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Phone
                    </th>

                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Plan
                    </th>

                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Join Date
                    </th>

                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {members
                    .slice()
                    .reverse()
                    .slice(0, 5)
                    .map((member, index) => (
                      <tr
                        key={member.id ?? index}
                        className="border-b border-slate-600/20 transition hover:bg-white/5"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                              <MdPeople size={21} />
                            </div>

                            <div>
                              <p className="font-medium text-white">
                                {member.name ||
                                  member.fullName ||
                                  "Unknown Member"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {member.phone ||
                            member.phoneNumber ||
                            "-"}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-300">
                          {member.plan ||
                            member.membershipPlan ||
                            member.membership ||
                            "-"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {member.joinDate ||
                            member.date ||
                            member.createdAt ||
                            "-"}
                        </td>

                        <td className="px-6 py-4">
                          <span className="inline-flex rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );

}

export default Dashboard;