import members from "./fields/members.js";
import attendance from "./fields/attendance.js";
import payments from "./fields/payments.js";
import expenses from "./fields/expenses.js";
import trainers from "./fields/trainers.js";
import plans from "./fields/plans.js";
import workouts from "./fields/workouts.js";
import settings from "./fields/settings.js";
export const fields = { members, attendance, payments, expenses, trainers, plans, workouts, settings };
export const types = {
  phone: "tel",
  age: "number",
  amount: "number",
  salary: "number",
  price: "number",
  duration: "number",
  date: "date",
  startDate: "date",
  end: "date",
  checkIn: "time",
  checkOut: "time",
  email: "email",
};
export function options(kind, key) {
  if (key === "status")
    return kind === "attendance" ? ["حاضر", "غایب", "ناوقت", "رخصت"] : ["فعال", "غیرفعال"];
  if (key === "method") return ["نقدی", "انتقال بانکی", "دیگر"];
}
export function required(kind, key) {
  return (
    ![
      "description",
      "notes",
      "end",
      "planId",
      "checkIn",
      "checkOut",
      "sets",
      "reps",
      "rest",
      "email",
      "address",
      "age",
      "salary",
      "goal",
      "days",
      "category",
      "specialty",
    ].includes(key) && !(kind === "settings" && key === "phone")
  );
}
