import { activeMembers } from "../features/members/membership";
import Records from "../components/Records";

export default function Members(props) {
  return (
    <Records {...props} kind="members" label="اعضای فعال" summarize={(rows) => activeMembers(rows).length} />
  );
}
