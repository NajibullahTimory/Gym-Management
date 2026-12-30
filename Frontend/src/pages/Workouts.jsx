import Records from "../components/Records";

export default function Workouts(props) {
  return (
    <Records
      {...props}
      kind="workouts"
      label="اعضای دارای برنامه"
      summarize={(rows) => new Set(rows.map((r) => r.memberId)).size}
    />
  );
}
