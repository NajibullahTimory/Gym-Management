import Records from "../components/Records";

export default function Trainers(props) {
  return (
    <Records
      {...props}
      kind="trainers"
      label="مربیان فعال"
      summarize={(rows) => rows.filter((r) => r.status === "فعال").length}
    />
  );
}
