import { LeadershipView } from "../../components/site/LeadershipView";
import { pageMeta } from "../../lib/pageMeta";
import frMessages from "../../../messages/fr.json";

export const metadata = pageMeta("/leadership", "fr", frMessages.leadershipPage.meta);

export default function LeadershipPage() {
  return <LeadershipView dictionary={frMessages} locale="fr" />;
}
