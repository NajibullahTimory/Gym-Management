export const today = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const formatter = new Intl.NumberFormat("fa-AF");
export const num = (n) => formatter.format(Number(n));
export const digits = (v) => v.replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) % 16);
