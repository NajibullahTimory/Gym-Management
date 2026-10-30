import { useEffect, useState } from "react";

// کلید لوکل استرج 
const ATTENDANCE_KEY = "gym_attendance";
const MEMBERS_KEY = "gym_members";

function Atendance() {
  const [attendance, setAttendance] = useState([]);
  const [members, setMembers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const [form, setForm] = useState({
    memberId: "",
    date: "",
    checkIn: "",
    checkOut: "",
    status: "Present",
  });
 // وقتی صفحه باز شد اطلاحات استرج را رندر میکند
  useEffect(() => {
    const savedAttendance =
      localStorage.getItem(ATTENDANCE_KEY);

    const savedMembers =
      localStorage.getItem(MEMBERS_KEY);

    if (savedAttendance) {
      setAttendance(JSON.parse(savedAttendance));
    }

    if (savedMembers) {
      setMembers(JSON.parse(savedMembers));
    }

    setForm((prev) => ({
      ...prev,// مقدار قبلی فورم
      date: getToday(),// مقدار داتا را برابر به تاریخ امروز قرار بده
    }));
  }, []);

  function getToday() {
    const today = new Date();

    const year = today.getFullYear();// سال موجود در داخل تاریخ امروز را استخراج کن

    const month = String(
      today.getMonth() + 1 // برای ماه ۸
    ).padStart(2, "0"); // اگر عدد کوتاه تر از ۲ کرکتر بود از سمت چپ ۰ اضافه کن

    const day = String(
      today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function saveAttendance(data) {
    localStorage.setItem(
      ATTENDANCE_KEY,
      JSON.stringify(data)
    );

    setAttendance(data);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm({
      memberId: "",
      date: getToday(),
      checkIn: "",
      checkOut: "",
      status: "Present",
    });

    setEditingId(null);
  }

  function getMemberName(memberId) {
    const member = members.find(
      (item) =>
        String(item.id) === String(memberId)
    );

    if (!member) {
      return "Unknown Member";
    }

    return (
      member.name ||
      member.fullName ||
      "Unknown Member"
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      form.memberId === "" ||
      form.date === "" ||
      form.checkIn === ""
    ) {
      alert(
        "Please select a member, date and check-in time."
      );

      return;
    }

    const member = members.find(
      (item) =>
        String(item.id) ===
        String(form.memberId)
    );

    const memberName = member
      ? member.name ||
        member.fullName ||
        "Unknown Member"
      : "Unknown Member";

    const attendanceData = {
      memberId: form.memberId,
      memberName: memberName,
      date: form.date,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      status: form.status,
    };

    if (editingId !== null) {
      const updatedAttendance =
        attendance.map((item) => {
          if (item.id === editingId) {
            return {
              ...item,
              ...attendanceData,
            };
          }

          return item;
        });

      saveAttendance(updatedAttendance);
    } else {
      const newAttendance = {
        id: Date.now(),
        ...attendanceData,
      };

      saveAttendance([
        ...attendance,
        newAttendance,
      ]);
    }

    resetForm();
  }

  function handleEdit(item) {
    setEditingId(item.id);

    setForm({
      memberId: item.memberId || "",
      date: item.date || "",
      checkIn: item.checkIn || "",
      checkOut: item.checkOut || "",
      status: item.status || "Present",
    });
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this attendance record?"
    );

    if (!confirmed) {
      return;
    }

    const updatedAttendance =
      attendance.filter(
        (item) => item.id !== id
      );

    saveAttendance(updatedAttendance);

    if (editingId === id) {
      resetForm();
    }
  }

  const today = getToday();

  const todayAttendance =
    attendance.filter(
      (item) => item.date === today
    );
 const presentCount =
    todayAttendance.filter(
      (item) =>
        item.status === "Present"
    ).length;

  const absentCount =
    todayAttendance.filter(
      (item) =>
        item.status === "Absent"
    ).length;

  const lateCount =
    todayAttendance.filter(
      (item) =>
        item.status === "Late"
    ).length;

  const filteredAttendance =
    attendance.filter((item) => {
      const memberName =
        getMemberName(
          item.memberId
        ).toLowerCase();

      const searchText =
        search.toLowerCase();

      const matchesSearch =
        memberName.includes(searchText);

      const matchesDate =
        dateFilter === "" ||
        item.date === dateFilter;

      return (
        matchesSearch &&
        matchesDate
      );
    });

  return (
    <div className="min-h-screen p-6">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Attendance
        </h1>

        <p className="mt-2 text-slate-400">
          Manage gym member attendance
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-4">

        <div className="rounded-2xl bg-[#325E6A] p-6">
          <p className="text-sm text-slate-400">
            Today's Attendance
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            {todayAttendance.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-[#325E6A] p-6">
          <p className="text-sm text-slate-400">
            Present
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-400">
            {presentCount}
          </h2>
        </div>

        <div className="rounded-2xl bg-[#325E6A] p-6">
          <p className="text-sm text-slate-400">
            Absent
          </p>

          <h2 className="mt-2 text-3xl font-bold text-red-400">
            {absentCount}
          </h2>
        </div>

        <div className="rounded-2xl bg-[#325E6A] p-6">
          <p className="text-sm text-slate-400">
            Late
          </p>

          <h2 className="mt-2 text-3xl font-bold text-yellow-400">
            {lateCount}
          </h2>
        </div>

      </div>

      <div className="mb-8 rounded-2xl bg-[#325E6A] p-6">

        <h2 className="mb-6 text-xl font-semibold text-white">
          {editingId !== null
            ? "Edit Attendance"
            : "Add Attendance"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Member
            </label>

            <select
              name="memberId"
              value={form.memberId}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="">
                Select Member
              </option>

              {members.map((member) => (
                <option
                  key={member.id}
                  value={member.id}
                >
                  {member.name ||
                    member.fullName ||
                    "Member"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Date
            </label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Check In
            </label>
 <input
              type="time"
              name="checkIn"
              value={form.checkIn}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Check Out
            </label>

            <input
              type="time"
              name="checkOut"
              value={form.checkOut}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="Present">
                Present
              </option>

              <option value="Absent">
                Absent
              </option>

              <option value="Late">
                Late
              </option>
            </select>
          </div>

          <div className="flex items-end gap-3">

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
            >
              {editingId !== null
                ? "Update"
                : "Add Attendance"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl bg-slate-600 px-6 py-3 font-semibold text-white"
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">

        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search member..."
          className="w-full rounded-xl bg-slate-800 px-5 py-3 text-white outline-none placeholder:text-slate-500"
        />

        <input
          type="date"
          value={dateFilter}
          onChange={(event) =>
            setDateFilter(event.target.value)
          }
          className="w-full rounded-xl bg-slate-800 px-5 py-3 text-white outline-none"
        />

      </div>

      <div className="rounded-2xl bg-[#325E6A] p-6">

        <h2 className="mb-6 text-xl font-semibold text-white">
          Attendance Records
        </h2>

        {filteredAttendance.length === 0 ? (
          <div className="py-10 text-center text-slate-400">
            No attendance records found.
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b border-slate-700 text-left text-sm text-slate-400">

                  <th className="px-4 py-3">
                    Member
                  </th>

                  <th className="px-4 py-3">
                    Date
                  </th>

                  <th className="px-4 py-3">
                    Check In
                  </th>

                  <th className="px-4 py-3">
                    Check Out
                  </th>

                  <th className="px-4 py-3">
                    Status
                  </th>

                  <th className="px-4 py-3">
                    Actions
                  </th>

                </tr>
              </thead>

              <tbody>

                {filteredAttendance.map(
                  (item) => (
                    <tr
                      key={item.id}
                      className="border-b border-slate-700"
                    >
 <td className="px-4 py-4 font-medium text-white">
                        {getMemberName(
                          item.memberId
                        )}
                      </td>

                      <td className="px-4 py-4 text-slate-300">
                        {item.date}
                      </td>

                      <td className="px-4 py-4 text-slate-300">
                        {item.checkIn || "-"}
                      </td>

                      <td className="px-4 py-4 text-slate-300">
                        {item.checkOut || "-"}
                      </td>

                      <td className="px-4 py-4">

                        <span
                          className={
                            item.status ===
                            "Present"
                              ? "rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400"
                              : item.status ===
                                "Late"
                              ? "rounded-full bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400"
                              : "rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-400"
                          }
                        >
                          {item.status}
                        </span>

                      </td>

                      <td className="px-4 py-4">

                        <div className="flex gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              handleEdit(item)
                            }
                            className="rounded-lg bg-blue-500/10 px-3 py-2 text-sm text-blue-400"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(
                                item.id
                              )
                            }
                            className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Atendance;