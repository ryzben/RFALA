import { LeadershipView } from "../../components/site/LeadershipView";
import { pageMeta } from "../../lib/pageMeta";
import enMessages from "../../../messages/en.json";

export const metadata = pageMeta("/leadership", "en", enMessages.leadershipPage.meta);

export default function LeadershipPage() {
  return <LeadershipView dictionary={enMessages} locale="en" />;
}
