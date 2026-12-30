import Records from "../components/Records";

export default function Plans(props) {
  return (
    <Records
      {...props}
      kind="plans"
      label="بسته‌های فعال"
      summarize={(rows) => rows.filter((r) => r.status === "فعال").length}
    />
  );
}
