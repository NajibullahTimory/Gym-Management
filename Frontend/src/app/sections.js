import members from "../pages/Members";
import attendance from "../pages/Attendance";
import payments from "../pages/Payments";
import expenses from "../pages/Expenses";
import trainers from "../pages/Trainers";
import plans from "../pages/Plans";
import workouts from "../pages/Workouts";

import home from "../pages/Dashboard";
import settings from "../pages/SettingsPage";
import reports from "../pages/Reports";
import {
  Users,
  CalendarCheck,
  Wallet,
  Receipt,
  Contact,
  Layers,
  Activity,
  ChartColumn,
  Settings,
  LayoutDashboard,
} from "lucide-react";
import { fields } from "../../../database/shared/fields";
const pages = { home, members, attendance, payments, expenses, trainers, plans, workouts, reports, settings };
const menu = {
  home: LayoutDashboard,
  members: Users,
  attendance: CalendarCheck,
  payments: Wallet,
  expenses: Receipt,
  trainers: Contact,
  plans: Layers,
  workouts: Activity,
  reports: ChartColumn,
  settings: Settings,
};
export const title = (k) => fields[k]?.[0] || (k === "home" ? "خانه" : "گزارش‌ها");

export const sections = Object.fromEntries(
  Object.keys(menu).map((id) => [id, { Page: pages[id], Icon: menu[id] }]),
);
