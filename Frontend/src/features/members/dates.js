export function endDate(start, days) {
  if (!start || !Number.isInteger(days) || days < 1 || days > 36500) return "";
  const date = new Date(start + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + days - 1);
  return date.toISOString().slice(0, 10);
}
export function renewalStart(row, today) {
  const first = row.date > today ? row.date : today;
  return row.end >= first ? endDate(row.end, 2) : first;
}
