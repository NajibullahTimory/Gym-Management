import RenewalPicker from "./features/members/RenewalPicker";
import DailyForm from "./components/DailyForm";
import MemberForm from "./features/members/MemberForm";
import { useGym } from "./app/useGym";
import { sections } from "./app/sections";
import { Sidebar } from "./layouts/Sidebar";
import { Header } from "./layouts/Header";
import Editor from "./components/Editor";

export default function App() {
  const {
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
    close,
  } = useGym();
  if (!db)
    return (
      <main dir="rtl">
        <p role="status">{error || "در حال باز کردن برنامه..."}</p>
      </main>
    );
  const target = edit?.kind || kind;
  const Form =
    edit?.renew && !edit.row.id
      ? RenewalPicker
      : !edit?.row.id && ["attendance", "payments"].includes(target)
        ? DailyForm
        : target === "members" && !edit?.remove
          ? MemberForm
          : Editor;
  const { Page } = sections[kind];
  const settings = db.settings[0] || {};
  return (
    <>
      <Sidebar {...{ open, settings, kind, go, toggle }} />
      <main inert={!!edit}>
        <Header {...{ go, kind, toggle, dark, theme }} />
        {!edit && error && <p role="alert">{error}</p>}
        {note && (
          <p className="green" role="status">
            {note}
          </p>
        )}
        <Page {...{ quick, db, go, q, search, show, settings, run, say, setDb }} />
      </main>
      {edit && <Form {...{ quick, go, db, kind, save, error, busy, close, ...edit }} />}
    </>
  );
}
