import { presentToday } from "../features/members/membership";
import Records from "../components/Records";

export default function Attendance(props) {
  return (
    <Records {...props} kind="attendance" label="حاضران امروز" summarize={(rows) => presentToday(rows)} />
  );
}
