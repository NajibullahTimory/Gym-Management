import Records from "../components/Records";

export default function Expenses(props) {
  return (
    <Records
      {...props}
      kind="expenses"
      label="مجموع مصارف به افغانی"
      summarize={(rows) => rows.reduce((a, r) => a + Number(r.amount), 0)}
    />
  );
}
