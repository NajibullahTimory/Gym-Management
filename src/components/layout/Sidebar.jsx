import { NavLink } from "react-router-dom";

import {
  MdDashboard,
  MdPeople,
  MdPersonAdd,
  MdPayment,
  MdMoneyOff,
  MdFitnessCenter,
  MdCardMembership,
  MdAssignment,
  MdFactCheck,
  MdBarChart,
  MdSettings,
  MdPerson,
} from "react-icons/md";


function Sidebar() {

const menuItems = [
  {
    title: "Dashboard",
    path: "/",
    icon: <MdDashboard />,
  },
  {
    title: "Members",
    path: "/members",
    icon: <MdPeople />,
  },
  {
    title: "Add Member",
    path: "/add-member",
    icon: <MdPersonAdd />,
  },
  {
    title: "Payments",
    path: "/payment",
    icon: <MdPayment />,
  },
  {
    title: "Expenses",
    path: "/expenses",
    icon: <MdMoneyOff />,
  },
  {
    title: "Trainers",
    path: "/trainers",
    icon: <MdFitnessCenter />,
  },
  {
    title: "Membership Plans",
    path: "/membership-plans",
    icon: <MdCardMembership />,
  },
  {
    title: "Workout Plans",
    path: "/workout-plans",
    icon: <MdAssignment />,
  },
  {
    title: "Attendance",
    path: "/attendance",
    icon: <MdFactCheck />,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: <MdBarChart />,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: <MdSettings />,
  },

];

  return (
    <aside className="w-64 min-h-screen bg-slate-900  text-white p-5">
      <h1 className="text-2xl font-bold mb-8">
        Gym Management
      </h1>

  <nav className="flex flex-col gap-3">
  {menuItems.map((item) => (
    <NavLink
      key={item.path}
      to={item.path}
     className={({ isActive }) =>`
  flex items-center gap-3 p-3 rounded-lg transition ${
    isActive
      ? "bg-[#24B1B1] text-white"
      : "text-gray-300 hover:bg-[#007979]"
  }`
}
    >
      {item.icon}
      <span>{item.title}</span>
    </NavLink>
  ))}
</nav>
    </aside>
  );
}

export default Sidebar;