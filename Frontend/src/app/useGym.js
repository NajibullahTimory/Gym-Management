import { useState, useEffect } from "react";
import { api } from "../lib/api";
export function useGym() {
  const [db, setDb] = useState(),
    [kind, page] = useState("home");
  const [q, search] = useState(""),
    [edit, setEdit] = useState(),
    [open, toggle] = useState(false);
  const [busy, wait] = useState(false),
    [error, fail] = useState(""),
    [note, say] = useState("");
  const [dark, theme] = useState(localStorage.gymTheme === "dark");
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.gymTheme = dark ? "dark" : "light";
  }, [dark]);
  async function run(task) {
    if (busy) return;
    wait(true);
    fail("");
    say("");
    try {
      await task();
    } catch (e) {
      fail(e.message);
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    api("data?view=compact")
      .then(setDb)
      .catch(() => fail("سرور را دوباره اجرا کنید."));
  }, []);
  function go(k, add = false) {
    if (busy) return;
    page(k);
    search("");
    toggle(false);
    setEdit(add ? { row: {} } : null);
    fail("");
    say("");
    window.scrollTo(0, 0);
  }

  function show(row, remove = false, renew = false) {
    fail("");
    setEdit({ row, remove, renew });
  }
  function quick(action, member) {
    if (busy) return;
    fail("");
    say("");
    const renew = action === "renew";
    setEdit({ kind: renew ? "members" : action, row: renew && member ? member : {}, renew, member });
  }
  function save(row) {
    const target = edit.kind || kind;
    run(async () => {
      const item = await api(edit.remove ? "delete" : "save", { kind: target, row, partial: true });
      setDb((current) => {
        const rows = current[target];
        const updated = edit.remove
          ? rows.filter((r) => r.id !== item.id)
          : row.id
            ? rows.map((r) => (r.id === item.id ? item : r))
            : [item, ...rows];
        return { ...current, [target]: updated };
      });
      setEdit(null);
      const messages = {
        attendance: "حاضری ثبت شد.",
        payments: "پرداخت ثبت شد.",
        members: "عضو جدید ثبت شد.",
      };
      say(
        edit.remove
          ? "حذف شد."
          : edit.renew
            ? "عضویت تمدید شد."
            : (!row.id && messages[target]) || "تغییرات ذخیره شد.",
      );
    });
  }

  return {
    db,
    kind,
    q,
    edit,
    open,
    busy,
    error,
    note,
    dark,
    theme,
    run,
    setDb,
    go,
    search,
    quick,
    show,
    toggle,
    say,
    save,
    close: () => {
      setEdit(null);
      fail("");
    },
  };
}
