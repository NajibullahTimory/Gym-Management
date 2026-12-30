export async function api(name, body) {
  const r = await fetch(
    "/api/" + name,
    body
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : {},
  );
  const data = await r.json();
  if (!r.ok) throw Error(data.error || "خطا در اتصال");
  return data;
}
