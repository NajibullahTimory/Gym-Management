import { fields, types, required, options } from "../../../database/shared/fields.js";
export function validate(kind, input) {
  const body = {};
  for (const [key, label] of Object.entries(fields[kind][2])) {
    const value = String(input[key] ?? "").trim();
    const invalid = () => {
      throw Error("لطفاً " + label + " را درست وارد کنید.");
    };
    if (!value) {
      if (required(kind, key)) invalid();
      continue;
    }
    if (typeof input[key] === "object" || value.length > 2000) invalid();
    if (
      types[key] === "number" &&
      (!/^\d{1,9}$/.test(value) || (+value < 1 && key !== "salary") || (key === "age" && +value > 120))
    )
      invalid();
    if (
      types[key] === "date" &&
      (!/^\d{4}-\d\d-\d\d$/.test(value) ||
        isNaN(Date.parse(value)) ||
        new Date(value).toISOString().slice(0, 10) !== value)
    )
      invalid();
    if (types[key] === "time" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) invalid();
    if (key === "phone" && (value.replace(/\D/g, "").length < 7 || !/^\+?[\d -]{7,19}$/.test(value)))
      invalid();
    if (options(kind, key) && !options(kind, key).includes(value)) invalid();
    body[key] = value;
  }
  if ((body.end && body.end < body.date) || body.checkOut < body.checkIn || (body.checkOut && !body.checkIn))
    throw Error("تاریخ یا ساعت پایان را بررسی کنید.");
  if (kind === "attendance" && !["حاضر", "ناوقت"].includes(body.status)) {
    delete body.checkIn;
    delete body.checkOut;
  }
  return body;
}
