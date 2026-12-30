import MemberPicker from "../../components/MemberPicker";
export default function RenewalPicker({ db, quick, close }) {
  return (
    <div
      className="veil"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <article role="dialog" aria-modal="true" className="modal">
        <h2 className="mb-4">تمدید عضویت</h2>
        {db.members.length ? (
          <MemberPicker members={db.members} choose={(m) => quick("renew", m)} />
        ) : (
          <button onClick={() => quick("members")}>ثبت اولین عضو</button>
        )}
        <footer>
          <button className="soft" onClick={close}>
            لغو
          </button>
        </footer>
      </article>
    </div>
  );
}
