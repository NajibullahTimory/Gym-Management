import Records from "../components/Records";

export default function Payments(props) {
  return (
    <Records
      {...props}
      kind="payments"
      label="مجموع پرداخت‌ها به افغانی"
      summarize={(rows) => rows.reduce((a, r) => a + Number(r.amount), 0)}
    />
  );
}
